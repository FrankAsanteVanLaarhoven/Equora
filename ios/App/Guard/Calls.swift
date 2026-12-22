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
            for key in rules.keys.sorted() {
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
