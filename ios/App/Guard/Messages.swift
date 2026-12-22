import IdentityLookup
import Foundation

// Only unknown SMS/MMS delivered by iOS. No persistence, network or logging.
final class Messages: ILMessageFilterExtension, ILMessageFilterQueryHandling {
    func handle(_ request: ILMessageFilterQueryRequest, context: ILMessageFilterExtensionContext,
                completion: @escaping (ILMessageFilterQueryResponse) -> Void) {
        let response = ILMessageFilterQueryResponse()
        let text = (request.messageBody ?? "").lowercased()
        let pressure = ["act now","immediately","do not tell","keep it secret","urgent"].contains { text.contains($0) }
        let extraction = ["transfer to a safe account","move your money to a safe account","send me your pin","send your password","reply with your verification code","pay with gift cards"].contains { text.contains($0) }
        let caution = ["never ","do not share","don't share","beware","will not ask"].contains { text.contains($0) }
        response.action = pressure && extraction && !caution ? .junk : .none
        completion(response)
    }
}
