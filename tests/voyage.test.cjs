// The same yearbook and callbacks as the static page, with a small event shim.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

function mount(y=1895,mode='solo'){
  const elements=new Map();
  function node(selector){
    if(!elements.has(selector))elements.set(selector,{
      innerHTML:'',classList:{add(){}},querySelector:node,querySelectorAll:()=>[],
      focus(){},scrollIntoView(){},setAttribute(){}
    });
    return elements.get(selector);
  }
  const context=vm.createContext({window:{},document:{querySelector:node,createElement:node}});
  for(const script of ['years','history-data','crossings','receipts','window','voyage']){
    const src=fs.readFileSync(path.join(__dirname,'..','docs',script+'.js'),'utf8');
    vm.runInContext(src,context,{filename:script+'.js'});
  }
  const {items,views}=context.window.HistoryReader;
  const root=node('#hwLife'),jumps=[];
  context.window.voyage(root,{
    y,items,views,mode,go:(t,i)=>jumps.push([t,i]),safe:String,
    link:([label,url])=>`<a href="${url}">${label}</a>`
  });
  const click=dataset=>{
    const button={dataset,closest:()=>node('.voy-idea')};
    root.onclick({target:{closest:()=>button}});
  };
  const change=(dataset,value)=>root.onchange({target:{value,dataset}});
  return {
    root,node,jumps,click,
    cards:()=>node('.voy-cards').innerHTML,
    log:()=>node('.voy-log').innerHTML,
    field:(i,k,v)=>change({vperson:''+i,vfield:k},v),
    limit:(k,v)=>change({vlimit:k},v),
    tick:value=>root.oninput({target:{id:'voyYear',value}})
  };
}
test('the Shanghai file distinguishes the four dates, scholarly limits, prompts and sources',()=>{
  const m=mount();
  for(const [age,year,evidence,source] of [
    [6,1901,/经正女学/,/ecnu\.edu\.cn/],[18,1913,/师范科/,/snnu\.edu\.cn/],
    [25,1920,/《新妇女》/,/sinica\.edu\.tw/],[40,1935,/江湾体育场/,/tyj\.sh\.gov\.cn/]
  ]){
    m.click({vage:String(age)});
    assert.match(m.cards(),evidence);assert.match(m.cards(),source);
    assert.match(m.cards(),/证据边界/);assert.match(m.cards(),/虚构设定/);
    m.click({vpick:`0,${year},0`});
  }
  assert.match(m.log(),/4 次选择/);
  m.field(0,'family',2);assert.doesNotMatch(m.log(),/4 次选择/);
  m.field(0,'family',0);assert.match(m.log(),/4 次选择/);
  m.click({vaction:'all'});
  assert.equal(m.cards().match(/class="voy-unit"/g).length,5);
  m.field(0,'born',2026);
  assert.equal(m.cards().match(/class="voy-unit"/g).length,1);
  assert.doesNotMatch(m.cards(),/2027 年|2032 年/);
});
test('the common clock respects three birthdays, independent choices, bounds and jumps to evidence',()=>{
  const m=mount(1895,'three');
  m.field(1,'born',1909);m.field(2,'born',1923);
  m.tick(1913);
  assert.match(m.cards(),/18 岁/);assert.match(m.cards(),/4 岁/);
  assert.match(m.cards(),/1923 年才出生/);
  m.tick(1935);
  for(let i=0;i<3;i++)m.click({vpick:`${i},1935,${i}`});
  assert.match(m.log(),/甲 · .*乙 · .*丙 · /);
  m.click({vaction:'prev'});m.click({vaction:'next'});
  assert.equal(m.cards().match(/data-vpick="[^"]+" aria-pressed="true"/g).length,3);
  const jump=m.cards().match(/data-vsee="([\d,]+)"/)[1];
  m.click({vsee:jump});assert.deepEqual(m.jumps,[jump.split(',').map(Number)]);
  m.limit('from',2000);m.limit('to',2000);
  assert.equal(m.node('#voyNow').textContent,2000);
  assert.ok(m.node('[data-vaction="prev"]').disabled&&m.node('[data-vaction="next"]').disabled);
});
test('each place and year has a contemporaneous record or identified estimate, never an invented biography',()=>{
  const m=mount(1895,'three');
  m.limit('to',2026);
  for(let r=0;r<9;r++){
    m.field(0,'place',r);
    for(let t=1895;t<=2026;t++){
      m.tick(t);
      const article=m.cards().split('</article>')[0];
      assert.match(article,/href="https:\/\//,r+' '+t);
      assert.match(article,/证据边界/);
      assert.doesNotMatch(article,/undefined|NaN/);
    }
  }
});
