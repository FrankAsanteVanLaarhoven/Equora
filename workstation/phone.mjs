import fs from 'node:fs'
import {pathToFileURL} from 'node:url'

export function selectPhone(devices, requested) {
  const phones = devices.filter(d =>
    d.available === true && d.simulator === false &&
    d.platform === 'com.apple.platform.iphoneos' &&
    /^iPhone/.test(d.modelName) && /^[a-f0-9-]{20,48}$/i.test(d.identifier) &&
    (!requested || d.identifier === requested))
  if (phones.length !== 1) throw Error('Connect one unlocked, paired iPhone or specify IOS_UDID. Check Xcode Devices and Simulators.')
  return phones[0].identifier
}
export function project(source, id, full) {
  if (!/^([a-z][a-z0-9-]*\.){2,}[a-z][a-z0-9-]*$/i.test(id)) throw Error('Invalid bundle identifier')
  if (!full) {
    const lines = source.split('\n')
    if ((source.match(/E404[0-9A-F]{20}/g)||[]).length !== 56 || lines.filter(l=>l.includes('E404000000000000000000')).length !== 32)
      throw Error('Review the modified extension targets before preparing the personal build')
    source = lines.filter(l=> !l.includes('E404000000000000000000') && !l.includes('CODE_SIGN_ENTITLEMENTS = Guard/App.entitlements')).join('\n')
    if (/Guard\/|\.appex|PBXTargetDependency/.test(source.replaceAll(/\/\*.*?\*\//g,''))) throw Error('Unexpected extension reference')
  }
  if ((source.match(/PRODUCT_BUNDLE_IDENTIFIER = app\.equora\.local;/g)||[]).length !== 2) throw Error('Unexpected signing settings')
  return source.replaceAll('app.equora.local',id)
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const [, , mode, arg, kind] = process.argv
  if (mode === 'select') console.log(selectPhone(JSON.parse(fs.readFileSync(0,'utf8')),arg))
  else if (mode === 'prepare') {
    if(fs.existsSync('.git') || !fs.existsSync('.phone-stage')) throw Error('Use an isolated build copy')
    const file = 'ios/App/App.xcodeproj/project.pbxproj'
    fs.writeFileSync(file,project(fs.readFileSync(file,'utf8'),arg,kind==='full'))
    for(const path of ['ios/App/App/AppDelegate.swift','ios/App/Guard/App.entitlements','ios/App/Guard/Calls.swift','capacitor.config.json']) {
      let s=fs.readFileSync(path,'utf8').replaceAll('app.equora.local',arg)
      if(kind!=='full') s=s.replace('bridge?.registerPluginInstance(EquoraGuard())','// No shared group in personal builds')
      fs.writeFileSync(path,s)
    }
  } else throw Error('Expected select or prepare')
}
