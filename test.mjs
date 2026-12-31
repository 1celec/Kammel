import test from 'node:test';
import assert from 'node:assert/strict';
import {change,manage,run,parseReport} from './kammel.mjs';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

for(const lang of ['ar','en']) for (const original of ['','\uFEFF# ملف\n','line\r\nmore','note\n\n','text']){
  test(lang+' · exact round trip '+JSON.stringify(original),()=>{
    const installed=change(original,'install',lang).text;
    assert.ok(installed.startsWith(original));
    assert.equal(change(installed,'install',lang).text,installed);
    assert.equal(change(installed,'remove').text,original);
  });
}
test('preserves subsequent edits outside the block',()=>{
  const text=change('before','install').text+'after';
  assert.equal(change(text,'remove').text,'before\nafter');
});
test('refuses ambiguous or edited blocks',()=>{
  const {text}=change('','install');
  for(const bad of [text+text,text.slice(0,-10),text.replace('execution','edit')])
    assert.throws(()=>change(bad,'remove'));
});
test('isolated install, status, remove, override and encoding guards',t=>{
  const home=fs.mkdtempSync(path.join(os.tmpdir(),'kammel-test-'));
  t.after(()=>fs.rmSync(home,{force:true,recursive:true}));
  const file=path.join(home,'AGENTS.md');
  assert.equal(manage(home,'status'),'absent');
  assert.equal(manage(home,'install','ar'),'installed');
  assert.equal(manage(home,'status'),'present (ar)');
  assert.equal(manage(home,'remove'),'removed');
  assert.equal(fs.readFileSync(file,'utf8'),'');
  fs.writeFileSync(file,Buffer.from([255,254]));
  assert.throws(()=>manage(home,'install'));
  fs.writeFileSync(file,'project\n');
  fs.writeFileSync(path.join(home,'AGENTS.override.md'),'priority');
  assert.throws(()=>manage(home,'install'));
  assert.equal(fs.readFileSync(file,'utf8'),'project\n');
});

async function loop(steps,max=3){
  let calls=0;
  const execute=async ({id,write,prompt})=>{
    assert.equal(id,calls?'session':undefined);
    assert.equal(write,false);
    assert.ok(prompt.includes(calls?'No new authorization':'Demo task'));
    const [status,next]=steps[calls++];
    return {id:'session',report:{status,next,summary:'progress',evidence:'check'}};
  };
  const code=await run('Demo task',{execute,max,log:()=>{}});
  return [code,calls];
}
test('resumes same thread then stops',async()=>assert.deepEqual(await loop([['continue','one'],['done','']]),[0,2]));
test('never auto-answers a blocker',async()=>assert.deepEqual(await loop([['blocked','permission']]),[2,1]));
test('bounds rounds',async()=>assert.deepEqual(await loop([['continue','a'],['continue','b']],2),[3,2]));
test('detects repeat',async()=>assert.deepEqual(await loop([['continue','a'],['continue',' A ']]),[3,2]));
test('requires a next step',async()=>assert.deepEqual(await loop([['continue',' ']]),[3,1]));
test('invalid limit',async()=>assert.rejects(loop([],9)));
const id='00000000-0000-4000-8000-000000000001';
const report={status:'continue',summary:'one',evidence:'two',next:'three'};
test('valid report',()=>assert.deepEqual(parseReport(JSON.stringify(report),id,id),{report,id}));
test('different or invalid session',()=>{
  for(const thread of ['--last','',id.replace(/1$/,'2')])
    assert.throws(()=>parseReport(JSON.stringify(report),thread,id));
});
test('malformed response, no evidence and unknown status fail closed',()=>{
  for(const payload of ['bad json','{}',JSON.stringify({...report,evidence:' '}),JSON.stringify({...report,status:'ok'})])
    assert.throws(()=>parseReport(payload,id));
});
