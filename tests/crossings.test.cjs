// Run with node --test tests/*.cjs. Network and localStorage are not needed.
const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const vm=require('node:vm');
const fs=require('node:fs');
const root=path.join(__dirname,'..','docs');
const context=vm.createContext({window:{}});
for(const key of ['years','history-data','crossings','receipts','window']){
  vm.runInContext(fs.readFileSync(path.join(root,key+'.js'),'utf8'),context);
}
const {CROSSINGS,RECEIPTS,HistoryReader}=context.window;
const {items,views,entrance,headline,dimensions}=HistoryReader;
const years=Array.from({length:132},(_,i)=>1895+i);
test('Every year has eight perspectives backed by narrative records before any figures are added',()=>{
  assert.equal(dimensions.length,8);
  let stories=0,figures=0;
  for(const y of years){
    const rows=items[y],stats=views(y);
    assert.equal(new Set(rows.map(z=>z.h)).size,rows.length,String(y));
    assert.ok(rows.length>=12);
    assert.ok(rows.length+stats.length>=20&&rows.length+stats.length<=30);
    for(const [t,,match] of dimensions)assert.ok(rows.some(match),y+' '+t);
    for(const r of ['日本','欧洲'])assert.ok(rows.some(z=>z.r===r&&!headline(z)),r+y);
    for(const z of [...rows,...stats]){
      assert.equal(y,z.y);
      assert.ok(z.r&&z.h&&z.b&&z.t);
      assert.match(z.source,/href="https?:\/\//);
      assert.doesNotMatch(z.b+z.h,/undefined|Infinity|NaN/);
    }
    assert.ok(stats.every(z=>z.t==='统计'));
    assert.ok(rows.every(z=>z.t!=='统计'));
    stories+=rows.length;
    figures+=stats.length;
  }
  assert.equal(stories,1715);
  assert.equal(figures,1451);
  assert.equal(Object.values(CROSSINGS.records).flat().length,721);
});
test('Reading order is varied and deterministic, retaining the 1895 opening and the two long series',()=>{
  const pairs=new Set();
  for(const y of years){
    const list=items[y],[a,b]=entrance(y,list);
    assert.notEqual(list[a].r,list[b].r);
    pairs.add(list[a].r+' '+list[b].r);
    if(y===1895)assert.deepEqual([list[a].p,list[b].p],['北京','京都']);
    // Intentional transport pairs in the opening, the bridge year and the intercity rail year.
    if([1895,1968,2008].includes(y))assert.equal(headline(list[b]),'日本交通');
    else assert.ok(!headline(list[a])&&!headline(list[b]),String(y));
  }
  assert.ok(pairs.size>=25);
  const records=Object.values(items).flat();
  for(const [name,count] of [['诺奖档案',236],['日本交通',130]])assert.equal(records.filter(z=>headline(z)===name).length,count);
});
test('Published links, party divisions and postal prices cover every year',()=>{
  const table=fs.readFileSync(path.join(root,'HISTORY.md'),'utf8');
  for(const y of years){
    const a=CROSSINGS.records[y];
    for(const row of a)assert.ok(['https:','http:'].includes(new URL(row.at(-1)[1]).protocol));
    const [c,n,dem,rep]=CROSSINGS.house[y%2?y:y-1];
    assert.ok(c===Math.floor((y-1895)/2)+54&&n>=dem+rep);
    assert.ok(RECEIPTS.post[1][y]>0);
    assert.ok(table.includes('year='+y+') | '+items[y].length+' | '+views(y).length+' |'),String(y));
  }
  assert.equal(RECEIPTS.post[1][1917],0.03);
  assert.equal(RECEIPTS.post[1][1919],0.02);
  assert.equal(RECEIPTS.post[1][2026],0.82);
});
test('Nine goods use observed nominal prices and matched wages. No imputed prices or mixed-year flour.',()=>{
  const {goods}=RECEIPTS;
  assert.equal(Object.keys(goods).length,9);
  let rows=0;
  for(const group of Object.values(goods)){
    assert.ok(Object.keys(group).length>=2);
    for(const [year,v] of Object.entries(group)){
      assert.ok(year>=1895&&year<=2026&&v.cost>0&&v.hour>0);
      assert.ok(v.note&&v.basis&&Number.isFinite(v.cost/v.hour));
      for(const ref of [v.price,v.wage])assert.match(ref[1],/^https:\/\//);
      rows++;
    }
  }
  assert.equal(rows,303);
  assert.equal(goods.eggs[1901].cost/goods.eggs[1901].hour,.22/.23);
  assert.equal(goods.eggs[2026].cost,2.301);
  assert.equal(goods.eggs[2026].hour,30.67);
  assert.equal(goods.milk[2026].cost,4.187/2);
  assert.equal(goods.bike[1901].cost,30);
  assert.equal(goods.bike[2001].cost,649.99);
  assert.ok(!goods.flour[1934]&&!goods.flour[1935]);
});
