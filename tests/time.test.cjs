const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const T = require('../docs/logic.js');
if (!globalThis.crypto) globalThis.crypto = require('node:crypto').webcrypto;
const start = Date.UTC(2024,1,29,5,7,0);
const plan = {income:1000, cost:300, fx:2, work:8, travel:.5, sleep:8, family:10, hours:15, learning:3, growth:4, days:200, study:120};
const flat = () => ({rent:100, years:Array.from({length:5},()=>({raise:0,promotion:0,rentChange:0,living:0,gap:0}))});
const snapshot = () => ({
  plans:[{...plan},{...plan,income:850}], assumptions:[flat(),flat()], weights:[100,0,0,0,0,0,0,0],
  names:['A','B'],pick:0,why:'今天的判断',worry:'一年以后',initial:0,rate:0,homeDays:7
});
const close = (a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} differs from ${b}`);
const probe = s=>T.alternatives(s.plans,s.initial,s.rate,s.assumptions,s.weights,s.homeDays);

test('the 60 monthly balances match the old year-end projection under flat assumptions',()=>{
  for(const [initial,rate] of [[1000,7],[-30000,8],[6000,-20]]){
    const actual=T.project(plan,initial,rate,flat());
    assert.equal(actual.months.length,61);
    assert.deepEqual(actual.assets,T.annual(plan,initial,rate).assets);
    actual.assets.forEach((n,i)=>assert.equal(n,actual.months[i*12]));
  }
  assert.throws(()=>T.annual({...plan,study:5500},0,0));
});
test('rent is part of costs, raises compound, unpaid months still incur expenses, annual return uses opening balance',()=>{
  const f=flat();
  f.years[0].gap=4;
  Object.assign(f.years[1],{raise:10,promotion:20,rentChange:10,living:5});
  const x=T.project(plan,1000,10,f);
  assert.equal(x.months[4],1000-4*600);
  assert.equal(x.months[5],1000-5*600+2000);
  close(x.assets[1],1100+8*2000-12*600);
  close(x.years[1].outlay,12*(220+420));
  close(x.years[1].income,12*2000*1.1*1.2);
  assert.throws(()=>T.project(plan,0,0,{...f,rent:310}));
  f.years[4].gap=1.5;
  assert.throws(()=>T.project(plan,0,0,f));
});
test('raises solve two different goals, and an unobtainable goal has no fabricated threshold',()=>{
  const s=snapshot();
  const r=probe(s);
  assert.equal(r.payMatch,1000);
  assert.ok(r.payWin>1000);
  s.plans[1].income=r.payWin;
  assert.ok(+probe(s).baseline.score.toFixed(2)>0);
  s.plans[1].income-=.01;
  assert.equal(+probe(s).baseline.score.toFixed(2),0);
  s.weights=[0,0,0,0,100,0,0,0];
  assert.equal(probe(s).payWin,null);
  s.assumptions[1].years.forEach(y=>y.gap=12);
  assert.equal(probe(s).payMatch,null);
});
test('time freed by a shorter commute, one visit, no promotion and catch-up are isolated changes',()=>{
  const s=snapshot();
  s.plans[1].income=1200;
  s.assumptions[1].years[0].gap=2;
  s.assumptions[1].years[2].promotion=10;
  const r=probe(s);
  close(r.commute.free-r.baseline.free,100);
  close(r.oneVisit.family,7*16);
  close(r.baseline.assets-r.noPromotion.assets,3*12*1200*2*.10);
  assert.deepEqual(r.intersections,[{month:12,catcher:1,tied:true}]);
  assert.equal(s.assumptions[1].years[2].promotion,10);
});
test('a decision is copied at sealing, compared at maturity, and remains recoverable across versions',async()=>{
  const s=snapshot();s.assumptions[0].years[0].gap=3;
  const letter=T.makeNote('prediction','1y',start,s);
  s.plans[0].income=0;
  const ex=T.expected(letter.snapshot,0);
  assert.equal(ex.income,18000);assert.equal(ex.commitment,1275);
  const observed={pick:0,values:{income:0,assets:-5,study:300}};
  const blank=['','','',''];
  assert.throws(()=>T.addReview(letter,blank,letter.due-1,observed));
  assert.throws(()=>T.cleanActual({pick:0,values:{study:6000,free:3000}}));
  const saved=T.addReview(letter,blank,letter.due,observed);
  assert.deepEqual(saved.reviews[0].actual,observed);
  assert.deepEqual(T.decode(T.encode([saved])),[saved]);
  const old=T.makeNote('existing','30d',start);
  for(const v of [1,2]){
    const oldText=JSON.stringify({format:`tiny-lab.letters/${v}`,notes:[old]});
    assert.deepEqual(T.merge(await T.restore(oldText),[saved]),[old,saved]);
  }
  const corrupt=JSON.parse(T.encode([saved]));corrupt.notes[0].snapshot.plans[1].income='text';
  assert.throws(()=>T.decode(JSON.stringify(corrupt)));
});
test('encrypted exports restore exactly and reject the wrong passphrase, malformed input and altered contents',async()=>{
  const notes=[T.makeNote('保密内容','1y',start,snapshot())],key='a long fictional password';
  const packed=await T.protect(notes,key);
  assert.ok(!packed.includes('保密内容')&&!packed.includes('今天的判断'));
  assert.deepEqual(await T.restore(packed,key),notes);
  await assert.rejects(T.restore(packed,'different password'));
  const bad=JSON.parse(packed);bad.data=(bad.data[0]==='A'?'B':'A')+bad.data.slice(1);
  await assert.rejects(T.restore(JSON.stringify(bad),key));
  bad.iv='bad';await assert.rejects(T.restore(JSON.stringify(bad),key));
  await assert.rejects(T.protect(notes,'small'));
});
test('calendar includes only future reminders and excludes all text and assumptions',()=>{
  const note=T.makeNote('private text','1y',start,snapshot());
  const old=T.makeNote('old','30d',start);
  const text=T.calendar([old,note,note],old.due);
  assert.equal(text.match(/BEGIN:VEVENT/g).length,1);
  assert.match(text,/DTSTART:20250228T050700Z\r\n/);
  assert.doesNotMatch(text,/private text|今天的判断|一年以后/);
  assert.throws(()=>T.calendar([old,note],note.due));
});
test('a reversal on one clue followed by a reversal back is still two changes',()=>{
  const trace=[{choice:1},{choice:0,fact:'first'},{choice:1,fact:'second'},{choice:1,fact:'third'}];
  assert.deepEqual(T.evidence(trace).map(x=>[x.from,x.fact]),[[1,'first'],[0,'second']]);
});
test('historical purchasing power uses the CPI ratio, no pre-1938 wage imputation, and accepts explicit wages',()=>{
  const ctx={window:{}};
  vm.runInNewContext(fs.readFileSync(require.resolve('../docs/years.js'),'utf8'),ctx);
  const d=ctx.window.YEARBOOK;
  for(let y=1895;y<=2026;y++){
    const r=T.uptake(d,y,2026,.22);
    close(r.converted,.22*d.cpi[2026]/d.cpi[y]);
    assert.equal(r.sourceWage===null,y<1938);
  }
  const est=T.uptake(d,1901,2026,.22,.23);
  close(est.targetHours,est.converted/.23);
  assert.equal(est.sourceHours,null);
  assert.throws(()=>T.uptake(d,2027,2026,1));
  assert.throws(()=>T.uptake(d,2026,2026,1,0));
});
