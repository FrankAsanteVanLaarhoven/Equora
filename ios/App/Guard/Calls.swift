import CallKit
import Foundation

final class Calls: CXCallDirectoryProvider {
    override func beginRequest(with context: CXCallDirectoryExtensionContext) {
        guard let file = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier:"group.app.equora.local.guard")?.appendingPathComponent("rules.json") else {
            context.cancelRequest(withError: CocoaError(.fileReadNoPermission))
            return
        }
        do {
            var rules = [String:String]()
            if FileManager.default.fileExists(atPath:file.path) {
                rules = try JSONDecoder().decode([String:String].self, from:Data(contentsOf:file))
            }
            if context.isIncremental {
                context.removeAllBlockingEntries()
                context.removeAllIdentificationEntries()
            }
            // CallKit requires strictly ascending numeric order across calling codes.
            for key in rules.keys.sorted(by: { ($0.count, $0) < ($1.count, $1) }) {
                if let mode = rules[key], mode.hasPrefix("label:"),
                   key.range(of:"^[1-9][0-9]{5,14}$", options:.regularExpression) != nil,
                   let n = Int64(key) {
                    context.addIdentificationEntry(withNextSequentialPhoneNumber:n, label:String(mode.dropFirst(6)))
                    continue
                }
                guard key.range(of:"^44[1-35789][0-9]{9}$", options:.regularExpression) != nil, let n = Int64(key) else {continue}
                if rules[key] == "block" {
                    context.addBlockingEntry(withNextSequentialPhoneNumber:n)
                } else if rules[key] == "warn" {
                    context.addIdentificationEntry(withNextSequentialPhoneNumber:n, label:"Equora • Verify before answering")
                }
            }
            context.completeRequest()
        } catch { context.cancelRequest(withError:error) }
    }
}
