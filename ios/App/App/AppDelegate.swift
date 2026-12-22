import UIKit
import Capacitor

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
public class DeviceTools: CAPPlugin, CAPBridgedPlugin {
 public let identifier = "DeviceTools"
 public let jsName = "DeviceTools"
 public let pluginMethods: [CAPPluginMethod] = [
  CAPPluginMethod(name:"readText",returnType:CAPPluginReturnPromise),
  CAPPluginMethod(name:"listen",returnType:CAPPluginReturnPromise)
 ]
 private var task: SFSpeechRecognitionTask?
 private let engine = AVAudioEngine()
 private var pending: CAPPluginCall?
 private var recognizer: SFSpeechRecognizer?
 private var deadline: DispatchWorkItem?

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
 @objc func listen(_ call: CAPPluginCall) {
  SFSpeechRecognizer.requestAuthorization { status in
   guard status == .authorized else {call.reject("Speech permission required");return}
   AVAudioSession.sharedInstance().requestRecordPermission { granted in
    guard granted else {call.reject("Microphone access required");return}
    DispatchQueue.main.async {self.start(call)}
   }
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
