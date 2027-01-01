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

test('original curated snapshots have sources and chronological theme trails',()=>{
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
});


const A={income:16800,cost:8400,work:7.5,travel:.5,days:235,hours:32,family:18,learning:5,growth:5,sleep:8,fx:1};
const B={income:27600,cost:12200,work:9,travel:1.5,days:248,hours:18,family:12,learning:9,growth:10,sleep:8,fx:1};
const weights=[18,7,5,6,10,14,20,20];
const a=api.annual(A,0,0),b=api.annual(B,0,0);
const approx=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+' ≠ '+y);

test('life comparison preserves all eight percentages and reverses with free time',()=>{
  const prefs=api.preference(a,b,weights);
  assert.ok(prefs.score>0);
  assert.equal(prefs.score,-api.preference(b,a,weights).score);
  assert.equal(api.preference(a,a,weights).score,0);
  assert.ok(api.preference(a,b,api.weightsAt(weights,7,70)).score<0);
  assert.deepEqual(prefs.gap,[10800,3800,254.5,469.5,-6,4,5,-14]);
  for(const i of [0,1,2,3,4,5,6,7]){
    const only=api.weightsAt(weights,i,100);
    assert.equal(Math.sign(api.preference(a,b,only).score),[1,-1,-1,-1,-1,1,1,-1][i]);
    for(const source of [weights,only]){
      for(let pct=0;pct<=100;pct++){
        const next=api.weightsAt(source,i,pct);
        assert.equal(next[i],pct);
        assert.equal(next.reduce((x,y)=>x+y,0),100);
        assert.ok(next.every(v=>v>=0&&Number.isInteger(v)));
      }
    }
  }
  assert.throws(()=>api.preference(a,b,[...weights,0]));
  assert.throws(()=>api.preference(a,b,weights.map(()=>0)));
  assert.throws(()=>api.weightsAt(weights,7,100.5));
});

test('time budgets, converted earnings, break-even time, five years of cash flow',()=>{
  assert.equal(a.commitment,1880);
  assert.equal(a.awake,3960);
  approx(a.other*365/7+a.family+a.free,a.awake);
  assert.equal(a.surplus,100800);
  approx(a.netHour,a.surplus/1880);
  approx(a.wageHour,16800*12/1880);
  assert.equal(a.assets[5],504000);
  const conversion=api.annual({...A,fx:.5},10000,10);
  assert.equal(conversion.assets[1],61400);
  assert.equal(conversion.assets[2],117940);
  const deficit=api.annual({...A,income:0,days:0,work:0,travel:0},-500,20);
  assert.equal(deficit.assets[5],-504500);
  assert.equal(deficit.netHour,null);
  const diff=api.trade(a,b);
  assert.equal(diff.gain,84000);
  approx(diff.extraPer100,724/840);
  approx(diff.lostPer100,730/840);
  assert.equal(api.trade(a,a).lostPer100,null);
  for(const invalid of [{hours:169},{family:78},{work:16},{days:0},{fx:0},{days:200.1},{growth:11},{cost:NaN}])
    assert.throws(()=>api.annual({...A,...invalid},0,0));
});

const price={pay:23000,tax:2000,fixed:3000,work:150,travel:20,prep:10,count:12,cost:250,
  free:25,day:8,weekend:16,gross:true};
test('gross, net, and disposable hourly prices agree, including tax, commute and preparation',()=>{
  const quote=api.price(price);
  assert.deepEqual(api.price({...price,pay:21000,gross:false}),quote);
  assert.equal(quote.hourly,100);
  assert.equal(quote.hours,2.5);
  assert.equal(quote.totalPrice,3000);
  assert.equal(quote.totalHours,30);
  assert.equal(quote.days,2.5/8);
  assert.equal(quote.weekends,2.5/16);
  approx(quote.totalPercent,100*30/(25*365/7));
  for(const hourly of [30,50,100,250,500]){
    const p=api.price({...price,direct:true,cost:10000,hourly});
    approx(p.hours,10000/hourly);
    approx(p.totalPercent,12*p.percent);
  }
  assert.equal(api.price({...price,cost:0}).totalPercent,0);
  for(const bad of [{pay:0},{count:1.5},{travel:600},{work:0},{cost:-100},{tax:20000},{weekend:49},{free:0},{direct:true,hourly:0}])
    assert.throws(()=>api.price({...price,...bad}));
});

test('five judgments log each switch and intersect values across all rounds',()=>{
  const answers=[0,0,2,1,1].map((choice,i)=>({choice,values:['安全',i===2?'机会':'效率']}));
  assert.deepEqual(api.reflections(answers),{shifts:[2,3],stable:['安全']});
  assert.deepEqual(api.reflections([]),{shifts:[],stable:[]});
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


test('migrate v1, gate responses until due and merge independent reflection histories',()=>{
  const {reviews,...old}=api.makeNote('明天还会记得吗','30d',Date.UTC(2026,0,5));
  const [n]=api.decode(JSON.stringify({format:'tiny-lab.letters/1',notes:[old]}));
  assert.deepEqual(n.reviews,[]);
  const answers=['   记得  ','','',''];
  assert.throws(()=>api.addReview(n,answers,n.due-1));
  assert.throws(()=>api.addReview(n,['','','',''],n.due));
  assert.throws(()=>api.addReview(n,['a'.repeat(751),'','',''],n.due));
  const first=api.addReview(n,answers,n.due);
  const second=api.addReview(n,answers,n.due+60);
  const merged=api.merge([second],[first,second]);
  assert.equal(merged.length,1);
  assert.equal(merged[0].reviews.length,2);
  assert.equal(merged[0].reviews[0].answers[0],'记得');
  assert.deepEqual(api.decode(api.encode(merged)),merged);
  assert.deepEqual(api.events(merged,n.due-1).map(e=>e.kind),['written']);
  assert.deepEqual(api.events(merged,n.due).map(e=>e.kind),['written','opened','review']);
  assert.deepEqual(api.events(merged,n.due+60).map(e=>e.kind),['written','opened','review','review']);
  const forged={...n,reviews:[{at:n.due-1,answers}]};
  assert.throws(()=>api.decode(api.encode([forged])));
  assert.throws(()=>api.decode(api.encode([{...n,reviews:Array(121).fill(first.reviews[0])}])));
});
/* Minimal event harness for the no-dependency static build. It checks events and
   data rendering only. Visual layout and native input behaviour need a browser. */
function laboratory(){
  const nodes=new Map(), saved=new Map(), events={};
  function node(key){
    if(!nodes.has(key)) nodes.set(key,{
      textContent:'',value:key==='#span'?'30d':'',dataset:{},innerHTML:'',
      style:{setProperty(){}},parentNode:{},getBoundingClientRect(){return {top:10}},
      querySelectorAll(){return []},setAttribute(){},focus(){},scrollIntoView(){},reportValidity(){return true},
      click(){this.onclick({target:this})}
    });
    return nodes.get(key);
  }
  const document={
    querySelector:node,addEventListener(){},querySelectorAll(q){
      if(q==='[name=clue]:checked')return [{parentNode:{textContent:'新证据'}}];
      if(q==='[name=value]:checked')return [{value:'财务稳定'}];
      if(q==='[data-reflect]')return [Object.assign(node('reflect'),{dataset:{reflect:'0'}})];
      if(q==='[data-answer]')return ['0','1','2'].map(i=>Object.assign(node('answer'+i),{dataset:{answer:i}}));
      return [];
    }
  };
  const now=Date.UTC(2026,0,1);
  let tick=now;
  class Clock extends Date {static now(){return tick}}
  const ctx={
    Blob, URLSearchParams, window:{mountChronicle(el){el.textContent="history mounted"},HISTORY_DATA:loadHistory(),scrollTo(){},addEventListener(k,fn){events[k]=fn}},
    Tiny:api,document,location:{hash:'',hostname:'mingtat.github.io'},setTimeout(){},clearTimeout(){},Date:Clock,
    localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}
  };
  vm.runInNewContext(code('app.js'),ctx);
  function go(slug){ctx.location.hash='#'+slug;events.hashchange()}
  return {node,go,advance:days=>{tick=now+days*86400000},saved,events};
}


test('landing page and deep links mount the chronicle on the full stage',()=>{
  const {node,go}=laboratory();
  assert.equal(node('#lab').textContent,'history mounted');
  go('history-window?year=1895');
  assert.match(node('main').innerHTML,/^<div id="lab"><\/div>$/);
  assert.match(node('.chapters').innerHTML,/history-window" aria-current="page"/);
});
test('ladder completes five choices, switches story and resets',()=>{
  const {node,go}=laboratory();go('invisible-ladder?mode=free');
  for(let i=0;i<5;i++)node('answer'+(i%2)).click();
  assert.match(node('#lab').innerHTML,/改变了 4 次/);
  assert.match(node('#lab').innerHTML,/财务稳定/);
  assert.match(node('#lab').innerHTML,/新证据/);
  node('#next').click();assert.match(node('#lab').innerHTML,/书店/);
  node('#again').click();assert.match(node('#lab').innerHTML,/一线员工/);
});
test('private text stays hidden until due and is escaped on display',()=>{
  const {node,go,advance}=laboratory();go('future-self');
  node('#letter').value='<b>在未来</b>';node('#span').value='30d';node('#seal').click();
  assert.doesNotMatch(node('#inbox').innerHTML,/在未来/);
  node('#time-notes').click();assert.doesNotMatch(node('#memory').innerHTML,/在未来/);
  advance(30);go('future-self');
  node('#response0-0').value='<b>仍记得</b>';node('reflect').click();
  node('#time-notes').click();
  assert.match(node('#memory').innerHTML,/&lt;b&gt;仍记得&lt;\/b&gt;/);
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
  for(const [k,v] of Object.entries(price))node('#'+k).valueAsNumber=v;
  node('#method').value='gross';
  node('#lab').oninput();assert.match(node('#price-out').innerHTML,/2.5/);
  go('life-exchange');
  for(const [i,p] of [A,B].entries())for(const [k,v] of Object.entries(p))node('#'+k+i).valueAsNumber=v;
  for(const id of ['#seed','#rate'])node(id).valueAsNumber=0;
  node('#lab').oninput({target:{id:'hours1'}});assert.match(node('#balance').innerHTML,/偏向 B/);
  node('#preset70').click();assert.match(node('#balance').innerHTML,/偏向 A/);
  node('#preset20').click();assert.match(node('#balance').innerHTML,/偏向 B/);
  assert.match(node('#sum').textContent,/100%/);
  node('#travel0').valueAsNumber=19;
  node('#lab').oninput({target:{id:'travel0'}});
  assert.match(node('#balance').innerHTML,/超过了 24/);
  assert.equal(node('#assets').innerHTML,'');
});
