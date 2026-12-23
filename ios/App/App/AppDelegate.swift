import UIKit
import Capacitor
import Darwin

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?
    private let privacy = UIView()

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Override point for customization after application launch.
        return true
    }

    func applicationWillResignActive(_ application: UIApplication) {
        if let window = window {
            privacy.frame = window.bounds
            privacy.backgroundColor = .systemBackground
            privacy.autoresizingMask = [.flexibleWidth, .flexibleHeight]
            window.addSubview(privacy)
        }
        // Sent when the application is about to move from active to inactive state. This can occur for certain types of temporary interruptions (such as an incoming phone call or SMS message) or when the user quits the application and it begins the transition to the background state.
        // Use this method to pause ongoing tasks, disable timers, and invalidate graphics rendering callbacks. Games should use this method to pause the game.
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        // Use this method to release shared resources, save user data, invalidate timers, and store enough application state information to restore your application to its current state in case it is terminated later.
        // If your application supports background execution, this method is called instead of applicationWillTerminate: when the user quits.
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        // Called as part of the transition from the background to the active state; here you can undo many of the changes made on entering the background.
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        privacy.removeFromSuperview()
        // Restart any tasks that were paused (or not yet started) while the application was inactive. If the application was previously in the background, optionally refresh the user interface.
    }

    func applicationWillTerminate(_ application: UIApplication) {
        // Called when the application is about to terminate. Save data if appropriate. See also applicationDidEnterBackground:.
    }

    func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
        // Called when the app was launched with a url. Feel free to add additional processing here,
        // but if you want the App API to support tracking app url opens, make sure to keep this call
        return ApplicationDelegateProxy.shared.application(app, open: url, options: options)
    }

    func application(_ application: UIApplication, continue userActivity: NSUserActivity, restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void) -> Bool {
        // Called when the app was launched with an activity, including Universal Links.
        // Feel free to add additional processing here, but if you want the App API to support
        // tracking app url opens, make sure to keep this call
        return ApplicationDelegateProxy.shared.application(application, continue: userActivity, restorationHandler: restorationHandler)
    }

}

import Speech
import Vision
import AVFoundation

class EquoraBridge: CAPBridgeViewController {
 override func capacitorDidLoad() {
    bridge?.registerPluginInstance(DeviceTools())
    bridge?.registerPluginInstance(EquoraGuard())
 }
}

@objc(DeviceTools)
public class DeviceTools: CAPPlugin, CAPBridgedPlugin, AVSpeechSynthesizerDelegate {
 public let identifier = "DeviceTools"
 public let jsName = "DeviceTools"
 public let pluginMethods: [CAPPluginMethod] = [
  CAPPluginMethod(name:"hmrcTelemetry",returnType:CAPPluginReturnPromise),
  CAPPluginMethod(name:"readText",returnType:CAPPluginReturnPromise),
  CAPPluginMethod(name:"providers",returnType:CAPPluginReturnPromise),
  CAPPluginMethod(name:"socialLogin",returnType:CAPPluginReturnPromise),
  CAPPluginMethod(name:"greet",returnType:CAPPluginReturnPromise),
  CAPPluginMethod(name:"stopGreeting",returnType:CAPPluginReturnPromise),
  CAPPluginMethod(name:"listen",returnType:CAPPluginReturnPromise),
  CAPPluginMethod(name:"stopListening",returnType:CAPPluginReturnPromise)
 ]
 private var task: SFSpeechRecognitionTask?
 private let engine = AVAudioEngine()
 private var pending: CAPPluginCall?
 private var speechCall: CAPPluginCall?
 private var recognizer: SFSpeechRecognizer?
 private var deadline: DispatchWorkItem?

 @objc func hmrcTelemetry(_ call: CAPPluginCall) {
  let defaults=UserDefaults.standard
  let deviceId=defaults.string(forKey:"equora.hmrc.device-id") ?? UUID().uuidString.lowercased()
  defaults.set(deviceId,forKey:"equora.hmrc.device-id")
  var addresses=Set<String>()
  var first: UnsafeMutablePointer<ifaddrs>?
  if getifaddrs(&first)==0 {
   var item=first
   while let current=item {
    let entry=current.pointee
    if let address=entry.ifa_addr, (address.pointee.sa_family == UInt8(AF_INET) || address.pointee.sa_family == UInt8(AF_INET6)) {
     var host=[CChar](repeating:0,count:Int(NI_MAXHOST))
     let len=socklen_t(address.pointee.sa_len)
     if getnameinfo(address,len,&host,socklen_t(host.count),nil,0,NI_NUMERICHOST)==0 {
      let value=String(cString:host).split(separator:"%").first.map(String.init) ?? ""
      if !value.isEmpty && value != "127.0.0.1" && value != "::1" { addresses.insert(value) }
     }
    }
    item=entry.ifa_next
   }
   freeifaddrs(first)
  }
  let formatter=ISO8601DateFormatter();formatter.formatOptions=[.withInternetDateTime,.withFractionalSeconds]
  let device=UIDevice.current
  call.resolve(["deviceId":deviceId,"localIps":Array(addresses).sorted(),"localIpsTimestamp":formatter.string(from:Date()),"osFamily":"iOS","osVersion":device.systemVersion,"manufacturer":"Apple","model":device.model])
 }

 @objc func readText(_ call: CAPPluginCall) {
  guard let data = Data(base64Encoded:call.getString("body") ?? "") else {call.reject("Image required");return}
  DispatchQueue.global(qos:.userInitiated).async {
   let request = VNRecognizeTextRequest()
   request.recognitionLevel = .accurate
   do {
    try VNImageRequestHandler(data:data,options:[:]).perform([request])
    let lines = request.results?.compactMap{$0.topCandidates(1).first?.string} ?? []
    call.resolve(["text":lines.joined(separator:"\n")])
   } catch {call.reject("Could not read photo")}
  }
 }
 private let social = SocialLogin()
 @objc func providers(_ call: CAPPluginCall) {
  call.resolve(["providers": social.providers])
 }
 @objc func socialLogin(_ call: CAPPluginCall) {
  DispatchQueue.main.async {
   self.social.start(call, on: self.bridge?.viewController?.view.window)
  }
 }
 // Speech recognition uses a record-only audio session. Let iOS manage
 // greeting playback separately, including after a voice command.
 private lazy var speaker: AVSpeechSynthesizer = {
  let engine = AVSpeechSynthesizer()
  engine.usesApplicationAudioSession = false
  engine.delegate = self
  return engine
 }()
 @objc func greet(_ call: CAPPluginCall) {
  DispatchQueue.main.async {
   guard UIApplication.shared.applicationState == .active, self.pending == nil, self.speechCall == nil,
         let text = call.getString("text"), text.count <= 180,
         let voice = AVSpeechSynthesisVoice(language: "en-GB") else {
    call.reject("English speech unavailable. Check device voice settings.")
    return
   }
   self.speaker.stopSpeaking(at: .immediate)
   let message = AVSpeechUtterance(string: text)
   message.voice = voice
   self.speechCall = call
   self.speaker.speak(message)
  }
 }
 @objc func stopGreeting(_ call: CAPPluginCall) {
  DispatchQueue.main.async {
   self.speaker.stopSpeaking(at: .immediate)
   let pending = self.speechCall
   self.speechCall = nil
   pending?.resolve()
   call.resolve()
  }
 }
 public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
  DispatchQueue.main.async {
   let pending = self.speechCall
   self.speechCall = nil
   pending?.resolve()
  }
 }
 public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
  DispatchQueue.main.async {
   let pending = self.speechCall
   self.speechCall = nil
   pending?.resolve()
  }
 }
 @objc func listen(_ call: CAPPluginCall) {
  SFSpeechRecognizer.requestAuthorization { status in
   guard status == .authorized else {call.reject("Speech permission required");return}
   AVAudioSession.sharedInstance().requestRecordPermission { granted in
    guard granted else {call.reject("Microphone access required");return}
    DispatchQueue.main.async {self.start(call)}
   }
  }
 }
 @objc func stopListening(_ call: CAPPluginCall) {
  DispatchQueue.main.async {
   if self.pending != nil { self.finish("") }
   call.resolve()
  }
 }
 private func start(_ call: CAPPluginCall) {
  guard pending == nil, let rec = SFSpeechRecognizer(locale: Locale(identifier:"en-GB")), rec.supportsOnDeviceRecognition else {call.reject("Offline speech unavailable");return}
  recognizer = rec
  let session = AVAudioSession.sharedInstance()
  do {
   try session.setCategory(.record,mode:.measurement)
   try session.setActive(true)
   let node = engine.inputNode
   let format = node.outputFormat(forBus:0)
   guard format.sampleRate > 0, format.channelCount > 0 else {try? session.setActive(false);call.reject("Audio input unavailable");return}
   let request = SFSpeechAudioBufferRecognitionRequest()
   request.requiresOnDeviceRecognition = true
   request.shouldReportPartialResults = true
   var transcript = ""
   pending = call
   node.installTap(onBus:0,bufferSize:1024,format:format) {buffer,_ in request.append(buffer)}
   engine.prepare()
   try engine.start()
   task = rec.recognitionTask(with:request) { result,error in
    DispatchQueue.main.async {
     guard self.pending === call else {return}
     if let result = result {transcript = result.bestTranscription.formattedString}
     if result?.isFinal == true || error != nil {self.finish(transcript)}
    }
   }
   let limit = DispatchWorkItem { [weak self] in
    if self?.pending === call {self?.finish(transcript)}
   }
   deadline = limit
   DispatchQueue.main.asyncAfter(deadline:.now()+9,execute:limit)
  } catch {
   if pending != nil {finish("")} else {call.reject("Microphone unavailable")}
  }
 }
 private func finish(_ text:String) {
  guard let call = pending else {return}
  pending = nil
  deadline?.cancel()
  engine.stop()
  engine.inputNode.removeTap(onBus:0)
  task?.cancel()
  task = nil
  try? AVAudioSession.sharedInstance().setActive(false)
  if text.isEmpty {call.reject("No speech recognised")} else {call.resolve(["text":text])}
 }
}

import CallKit

@objc(EquoraGuard)
public class EquoraGuard: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "EquoraGuard"
    public let jsName = "EquoraGuard"
    public let pluginMethods: [CAPPluginMethod] = ["status", "change", "enable"].map {
        CAPPluginMethod(name: $0, returnType: CAPPluginReturnPromise)
    }
    private let directory = "app.equora.local.Calls"
    private let manager = CXCallDirectoryManager.sharedInstance
    private var ruleFile: URL? {
        FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: "group.app.equora.local.guard")?.appendingPathComponent("rules.json")
    }
    private func read(_ url: URL) throws -> [String:String] {
        if !FileManager.default.fileExists(atPath: url.path) { return [:] }
        return try JSONDecoder().decode([String:String].self, from: Data(contentsOf: url))
    }
    @objc func status(_ call: CAPPluginCall) {
        guard let file = ruleFile, let rules = try? read(file) else {
            call.reject("Shared rules unavailable. Check App Group signing.")
            return
        }
        manager.getEnabledStatusForExtension(withIdentifier: directory) { state, error in
            let status = error != nil || state == .unknown ? "Call directory unavailable" : (state == .enabled ? "Call directory enabled" : "Call directory off")
            call.resolve(["status":status, "rules":rules])
        }
    }
    @objc func enable(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.manager.openSettings { error in
                if let error = error { call.reject(error.localizedDescription) }
                else { call.resolve() }
            }
        }
    }
    @objc func change(_ call: CAPPluginCall) {
        guard let file = ruleFile, let number = call.getString("number"),
              number.range(of:"^[1-9][0-9]{5,14}$", options:.regularExpression) != nil,
              let mode = call.getString("mode") else {
            call.reject("Check number or App Group signing.")
            return
        }
        do {
            var rules = try read(file)
            let isLabel = rules[number]?.hasPrefix("label:") == true
            switch mode {
            case "identify":
                guard (rules[number] == nil || isLabel),
                      let label = call.getString("label")?.trimmingCharacters(in: .whitespacesAndNewlines),
                      !label.isEmpty, label.count <= 48,
                      label.rangeOfCharacter(from: .controlCharacters) == nil else {
                    call.reject("Check the name and remove any existing warning or block first.")
                    return
                }
                rules[number] = "label:" + label
            case "forget" where isLabel:
                rules.removeValue(forKey: number)
            case "warn", "block", "remove":
                guard !isLabel, number.range(of:"^44[1-35789][0-9]{9}$", options:.regularExpression) != nil else {
                    call.reject("Check the UK number and remove any caller label first.")
                    return
                }
                rules[number] = mode == "remove" ? nil : mode
            default:
                call.reject("Check the selected rule.")
                return
            }
            try JSONEncoder().encode(rules).write(to:file, options:[.atomic,.completeFileProtectionUntilFirstUserAuthentication])
            var resources = URLResourceValues()
            resources.isExcludedFromBackup = true
            var url = file
            try url.setResourceValues(resources)
        } catch { call.reject("Could not update the rule file. Check settings."); return }
        manager.reloadExtension(withIdentifier:directory) { error in
            if error != nil {
                call.reject("Saved locally. Phone update unconfirmed. Enable or toggle Equora in call settings, then check again.")
            } else { call.resolve() }
        }
    }
}

import AuthenticationServices
import CryptoKit

// Only the broker subject and issuer leave native code. The vault password,
// device check and separate key remain local requirements.
private final class SocialLogin: NSObject, ASWebAuthenticationPresentationContextProviding, URLSessionTaskDelegate {
    private var session: ASWebAuthenticationSession?
    private weak var window: UIWindow?
    private let info = Bundle.main.infoDictionary ?? [:]
    private var project: String { info["EquoraAuthProject"] as? String ?? "" }
    private var publishable: String { info["EquoraAuthPublishableKey"] as? String ?? "" }
    private var scheme: String { (Bundle.main.bundleIdentifier ?? "") + ".auth" }
    private var issuer: String { "https://\(project).supabase.co/auth/v1" }
    var providers: [String] {
        guard project.range(of: "^[a-z0-9]{20}$", options: .regularExpression) != nil,
              publishable.hasPrefix("sb_publishable_") else { return [] }
        let enabled = (info["EquoraAuthProviders"] as? String ?? "").components(separatedBy: ",")
        return ["apple", "google", "facebook"].filter { enabled.contains($0) }
    }
    func presentationAnchor(for session: ASWebAuthenticationSession) -> ASPresentationAnchor {
        window ?? ASPresentationAnchor()
    }
    func urlSession(_ session: URLSession, task: URLSessionTask,
                    willPerformHTTPRedirection response: HTTPURLResponse,
                    newRequest request: URLRequest,
                    completionHandler: @escaping (URLRequest?) -> Void) {
        completionHandler(nil)
    }
    private func encoded(_ data: Data) -> String {
        data.base64EncodedString().replacingOccurrences(of: "+", with: "-")
            .replacingOccurrences(of: "/", with: "_").replacingOccurrences(of: "=", with: "")
    }
    func start(_ call: CAPPluginCall, on anchor: UIWindow?) {
        guard let anchor = anchor, session == nil,
              let provider = call.getString("provider"), providers.contains(provider) else {
            call.reject("Sign-in is unavailable. Use your local login.")
            return
        }
        window = anchor
        let verifier = encoded(SymmetricKey(size: .bits256).withUnsafeBytes { Data($0) })
        let challenge = encoded(Data(SHA256.hash(data: Data(verifier.utf8))))
        var url = URLComponents(string: issuer + "/authorize")!
        url.queryItems = [
            URLQueryItem(name: "provider", value: provider),
            URLQueryItem(name: "redirect_to", value: scheme + "://login/finish"),
            URLQueryItem(name: "code_challenge", value: challenge),
            URLQueryItem(name: "code_challenge_method", value: "s256")
        ]
        let flow = ASWebAuthenticationSession(url: url.url!, callbackURLScheme: scheme) { [weak self] callback, error in
            guard let self = self else { return }
            self.session = nil
            guard error == nil, let callback = callback,
                  let parts = URLComponents(url: callback, resolvingAgainstBaseURL: false),
                  parts.scheme == self.scheme, parts.host == "login", parts.path == "/finish",
                  parts.user == nil, parts.password == nil, parts.port == nil, parts.fragment == nil,
                  let codes = parts.queryItems?.filter({ $0.name == "code" }),
                  codes.count == 1, let code = codes.first?.value, !code.isEmpty else {
                call.reject("Sign-in cancelled or incomplete. Try again or use local login.")
                return
            }
            Task { await self.exchange(code, verifier, provider, call) }
        }
        flow.presentationContextProvider = self
        flow.prefersEphemeralWebBrowserSession = true
        session = flow
        if !flow.start() {
            session = nil
            call.reject("Could not open sign-in. Use local login.")
        }
    }
    private struct Token: Decodable { let access_token: String }
    private struct User: Decodable {
        let id: UUID
        let app_metadata: Metadata
        struct Metadata: Decodable { let providers: [String] }
    }
    private func exchange(_ code: String, _ verifier: String, _ provider: String, _ call: CAPPluginCall) async {
        let client = URLSession(configuration: .ephemeral, delegate: self, delegateQueue: nil)
        defer { client.finishTasksAndInvalidate() }
        func request(_ path: String, token: String? = nil) -> URLRequest {
            var req = URLRequest(url: URL(string: issuer + path)!, timeoutInterval: 20)
            req.setValue(publishable, forHTTPHeaderField: "apikey")
            if let token = token { req.setValue("Bearer " + token, forHTTPHeaderField: "Authorization") }
            return req
        }
        do {
            var post = request("/token?grant_type=pkce")
            post.httpMethod = "POST"
            post.setValue("application/json", forHTTPHeaderField: "Content-Type")
            post.httpBody = try JSONEncoder().encode(["auth_code": code, "code_verifier": verifier])
            let (body, response) = try await client.data(for: post)
            guard (response as? HTTPURLResponse)?.statusCode == 200 else { throw URLError(.userAuthenticationRequired) }
            let token = try JSONDecoder().decode(Token.self, from: body).access_token
            let (profile, status) = try await client.data(for: request("/user", token: token))
            guard (status as? HTTPURLResponse)?.statusCode == 200 else { throw URLError(.userAuthenticationRequired) }
            let user = try JSONDecoder().decode(User.self, from: profile)
            guard user.app_metadata.providers.contains(provider) else { throw URLError(.userAuthenticationRequired) }
            var end = request("/logout?scope=local", token: token)
            end.httpMethod = "POST"
            _ = try? await client.data(for: end)
            call.resolve(["subject": user.id.uuidString, "issuer": issuer])
        } catch {
            call.reject("Could not confirm the account. Check your connection or use local login.")
        }
    }
}
