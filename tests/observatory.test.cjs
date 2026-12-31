/* Run with node --test tests/observatory.test.cjs from repository root. */
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const api = require('../docs/logic.js');
const code = name=>fs.readFileSync(path.join(__dirname,'..','docs',name),'utf8');
const loadHistory=()=>{
  const context={window:{}};
  vm.runInNewContext(code('history-data.js'),context);
  return Array.from(context.window.HISTORY_DATA);
};

test('single-year windows and chronological theme trails',()=>{
  const data=loadHistory();
  const years=[...new Set(data.map(d=>d.year))];
  for(const year of [1914,1968,1989,2001,2020]) assert.ok(years.includes(year));
  assert.ok(years.length>=8);
  for (const year of years){
    const rows=api.records(data,year);
    assert.ok(rows.length>=3);
    assert.ok(rows.every(r=>r.year===year));
    assert.ok(new Set(rows.map(r=>r.region)).size>=3);
    for(const r of rows){
      for(const k of ['place','theme','title','body','source'])assert.ok(r[k].trim().length>0);
      assert.equal(new URL(r.url).protocol,'https:');
    }
  }
  const themes=[...new Set(data.map(d=>d.theme))];
  for(const theme of themes){
    const rows=api.records(data,0,theme);
    assert.ok(rows.every((r,i)=>r.theme===theme&&(!i||r.year>=rows[i-1].year)));
  }
  assert.equal(api.records(data,1000).length,0);
});

const a={income:100,cost:20,hours:52,learning:4,growth:7,freedom:10};
const b={income:300,cost:80,hours:20,learning:10,growth:8,freedom:2};
test('life priorities change the result and swapping alternatives negates it',()=>{
  assert.ok(api.compare([a,b],[1,0,0,0,0]).score>0);
  assert.ok(api.compare([a,b],[0,1,0,0,0]).score<0);
  const w=[1,2,1,2,1];
  assert.equal(api.compare([a,b],w).score,-api.compare([b,a],w).score);
  assert.equal(api.compare([a,a],w).score,0);
  assert.deepEqual(api.compare([a,b],w).gap,[140,-32,6,1,-8]);
  assert.throws(()=>api.compare([a,b],w.map(()=>0)));
  assert.throws(()=>api.compare([{...a,hours:169},b],w));
  assert.throws(()=>api.compare([a,{...b,cost:NaN}],w));
});
test('price includes commute, repeats, and impossible months',()=>{
  const args={pay:18000,work:160,travel:20,count:12,cost:250};
  assert.deepEqual(api.price(args),{hourly:100,hours:2.5,totalHours:30,totalPrice:3000});
  for(const bad of [{pay:0},{count:1.5},{travel:600},{work:0},{cost:-100}])assert.throws(()=>api.price({...args,...bad}));
});
test('letters unlock at elapsed days or calendar anniversaries including leap day',()=>{
  const time=Date.UTC(2024,1,29,4,30);
  for(const n of [30,100])assert.equal(api.dueAt(time,n+'d'),time+n*86400000);
  for(const n of [1,5,10])assert.equal(api.dueAt(time,n+'y'),Date.UTC(2024+n,1,28,4,30));
  assert.throws(()=>api.makeNote(' ','1y',time));
  assert.throws(()=>api.makeNote('Hi','0d',time));
  assert.throws(()=>api.makeNote('Hi','30d',NaN));
});
test('letter backup round-trip, deduplication, bounds and corrupted input',()=>{
  const one=api.makeNote('你好','1y',Date.UTC(2030,7,12));
  const two=api.makeNote('Hi','30d',one.created);
  const clone=api.decode(api.encode([two,one]));
  assert.deepEqual(clone,[two,one]);
  assert.deepEqual(api.merge([one],clone),[two,one]);
  assert.throws(()=>api.decode(api.encode([{...one,due:one.created}])));
  assert.throws(()=>api.decode('{}'));
  assert.throws(()=>api.decode(api.encode(new Array(121).fill(one))));
  assert.throws(()=>api.merge([],Array.from({length:121},(_,i)=>({...one,body:String(i)}))));
});

/* Minimal event harness for the no-dependency static build. It checks events and
   data rendering only. Visual layout and native input behaviour need a browser. */
function laboratory(){
  const nodes=new Map(), saved=new Map(), events={};
  function node(key){
    if(!nodes.has(key)) nodes.set(key,{
      textContent:'',value:key==='#span'?'30d':'',dataset:{},innerHTML:'',
      querySelectorAll(){return []},setAttribute(){},focus(){},scrollIntoView(){},reportValidity(){return true},
      click(){this.onclick({target:this})}
    });
    return nodes.get(key);
  }
  const document={
    querySelector:node,addEventListener(){},querySelectorAll(q){
      if(q==='[data-answer]')return ['0','1','2'].map(i=>Object.assign(node('answer'+i),{dataset:{answer:i}}));
      return [];
    }
  };
  const now=Date.UTC(2026,0,1);
  let tick=now;
  class Clock extends Date {static now(){return tick}}
  const ctx={
    window:{HISTORY_DATA:loadHistory(),scrollTo(){},addEventListener(k,fn){events[k]=fn}},
    Tiny:api,document,location:{hash:'',hostname:'mingtat.github.io'},setTimeout(){},clearTimeout(){},Date:Clock,
    localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}
  };
  vm.runInNewContext(code('app.js'),ctx);
  function go(slug){ctx.location.hash='#'+slug;events.hashchange()}
  return {node,go,advance:days=>{tick=now+days*86400000},saved,events};
}

test('history controls move across windows and back from a theme',()=>{
  const {node}=laboratory();
  assert.equal(node('#year').value,1968);
  node('#meanwhile').click();
  const first=node('#pairing').innerHTML;
  node('#rotate').click();
  assert.notEqual(node('#pairing').innerHTML,first);
  node('#theme').onchange({target:{value:loadHistory()[0].theme}});
  assert.ok(node('#meanwhile').hidden);
  node('#moments').onclick({target:{dataset:{jump:'1989'}}});
  assert.equal(node('#year').value,1989);
  assert.equal(node('#theme').value,'');
  node('#year').value='1000';node('#open').click();
  assert.match(node('#moments').innerHTML,/没有记录/);
});
test('ladder completes five choices, switches story and resets',()=>{
  const {node,go}=laboratory();go('invisible-ladder');
  for(let i=0;i<5;i++)node('answer'+(i%2)).click();
  assert.match(node('#lab').innerHTML,/改变了 4 次/);
  node('#next').click();assert.match(node('#lab').innerHTML,/巴士/);
  node('#again').click();assert.match(node('#lab').innerHTML,/一线员工/);
});
test('private text stays hidden until due and is escaped on display',()=>{
  const {node,go,advance}=laboratory();go('future-self');
  node('#letter').value='<b>在未来</b>';node('#span').value='30d';node('#seal').click();
  assert.doesNotMatch(node('#inbox').innerHTML,/在未来/);
  advance(30);go('future-self');
  assert.match(node('#inbox').innerHTML,/&lt;b&gt;在未来&lt;\/b&gt;/);
});
test('a damaged or cleared mailbox cannot leave an old letter on screen',()=>{
  const {node,go,saved,events}=laboratory();
  go('future-self');
  assert.match(node('#lab').innerHTML,/mingtat\.github\.io/);
  const key='tiny-lab.letters.v1';
  const good=api.encode([api.makeNote('已到期的信','30d',Date.UTC(2025,0,1))]);
  saved.set(key,good);
  events.storage({key});
  assert.match(node('#inbox').innerHTML,/已到期的信/);
  saved.set(key,'{');
  events.storage({key});
  assert.equal(node('#inbox').innerHTML,'');
  assert.equal(node('#export').disabled,true);
  assert.match(node('#status').textContent,/损坏/);
  node('#letter').value='留住草稿';
  node('#seal').click();
  assert.equal(saved.get(key),'{');
  assert.equal(node('#letter').value,'留住草稿');
  saved.clear();
  events.storage({key:null});
  assert.equal(node('#status').textContent,'');
  assert.match(node('#inbox').innerHTML,/还没有来信/);
});
test('legacy prompts and two calculators can be selected and run',()=>{
  const {node,go}=laboratory();
  go('angle-machine');node('#thought').value='想换个地方';node('#run').click();
  assert.match(node('#angles').innerHTML,/反方/);
  go('random-rule');const prior=node('#rule').textContent;node('#pick').click();
  assert.notEqual(node('#rule').textContent,prior);
  go('price');
  for(const [k,v] of Object.entries({cost:250,pay:18000,travel:20,work:160,count:12}))node('#'+k).valueAsNumber=v;
  node('#lab').oninput();assert.match(node('#price-out').innerHTML,/2.5/);
  go('life-exchange');
  for(const [i,p] of [a,b].entries())for(const [k,v] of Object.entries(p))node('#'+k+i).valueAsNumber=v;
  for(let i=0;i<5;i++)node('#w'+i).valueAsNumber=i?0:1;
  node('#lab').oninput();assert.match(node('#balance').innerHTML,/偏向 B/);
});
