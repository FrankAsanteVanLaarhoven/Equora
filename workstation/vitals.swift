// macOS only. Native read-only metrics. No network listener or process control.
import Foundation
import Darwin
func ticks() -> [UInt32] {
    var cpu = host_cpu_load_info_data_t()
    var count = mach_msg_type_number_t(MemoryLayout.size(ofValue:cpu)/MemoryLayout<integer_t>.size)
    let result = withUnsafeMutablePointer(to:&cpu) {
        $0.withMemoryRebound(to:integer_t.self,capacity:Int(count)) {
            host_statistics(mach_host_self(),HOST_CPU_LOAD_INFO,$0,&count)
        }
    }
    guard result == KERN_SUCCESS else { return [] }
    let v = cpu.cpu_ticks
    return [v.0,v.1,v.2,v.3]
}
func output(_ path:String,_ args:[String])->String {
    let p = Process(), out = Pipe()
    p.executableURL = URL(fileURLWithPath:path)
    p.arguments = args
    p.standardOutput = out
    do { try p.run() } catch { return "" }
    let data = out.fileHandleForReading.readDataToEndOfFile()
    p.waitUntilExit()
    return String(decoding:data,as:UTF8.self)
}
repeat {
    let a = ticks()
    Thread.sleep(forTimeInterval:1)
    let b = ticks()
    let diff = zip(a,b).map{Double($0.1 &- $0.0)}
    let total = diff.reduce(0,+)
    var metrics:[String:Any] = ["physicalBytes":ProcessInfo.processInfo.physicalMemory,
      "uptime":ProcessInfo.processInfo.systemUptime,
      "timestamp":Date().timeIntervalSince1970]
    if total > 0 { metrics["cpuPercent"] = 100*(1-diff[Int(CPU_STATE_IDLE)]/total) }
    let disk = try? FileManager.default.attributesOfFileSystem(forPath:NSHomeDirectory())
    metrics["diskFree"] = disk?[.systemFreeSize]
    metrics["diskSize"] = disk?[.systemSize]
    metrics["memory"] = output("/usr/bin/vm_stat",[])
    metrics["top20"] = output("/bin/ps",["-arcwwwxo","pid,pcpu,rss,comm"]).split(separator:"\n").prefix(21).map{String($0)}
    let gpu = output("/usr/sbin/ioreg",["-r","-d","1","-c","AGXAccelerator"])
    if let r = gpu.range(of:#""Device Utilization %"=\d+"#,options:.regularExpression) {
        metrics["gpuPercent"] = Int(gpu[r].split(separator:"=").last ?? "")
    }
    if let json = try? JSONSerialization.data(withJSONObject:metrics,options:[.sortedKeys]) {
        print(String(decoding:json,as:UTF8.self))
    }
} while CommandLine.arguments.contains("--watch")
