import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {selectPhone,project} from './phone.mjs'
const phone={identifier:'00008101-1234567890ABCDEF',available:true,platform:'com.apple.platform.iphoneos',simulator:false,modelName:'iPhone 16'}
const second={...phone,identifier:'00008101-1234567890ABCDE1'}
test('rejects unavailable devices, tablets, and simulators',()=>{
 assert.throws(()=>selectPhone([{...phone,available:false},{...phone,simulator:true},{...phone,modelName:'iPad'}]))
})
test('requires explicit selection with multiple phones',()=>{
 assert.throws(()=>selectPhone([phone,second]))
 assert.equal(selectPhone([phone,second],second.identifier),second.identifier)
 assert.equal(selectPhone([phone]),phone.identifier)
})
const source=readFileSync(new URL('../ios/App/App.xcodeproj/project.pbxproj',import.meta.url),'utf8')
test('personal target needs no group, extensions or app dependencies',()=>{
 const s=project(source,'app.equora.test',false)
 assert.doesNotMatch(s,/E404|CODE_SIGN_ENTITLEMENTS|\.appex/)
 assert.equal(s.match(/isa = PBXNativeTarget/g).length,1)
})
test('full build keeps both extension identifiers',()=>{
 const s=project(source,'app.equora.test',true)
 for(const ext of ['Calls','Messages'])assert.ok(s.includes('app.equora.test.'+ext))
})
test('rejects injected identifiers and unknown target layouts',()=>{
 assert.throws(()=>project(source,'a.b.c;\n',false))
 assert.throws(()=>project(source.replace('E404','BAD'),'app.equora.test',false))
})
