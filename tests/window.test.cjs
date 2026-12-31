// Run with node --test tests/*.cjs. No browser, network or dependencies required.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'../docs');
const context=vm.createContext({window:{}});
for(const file of ['history-data.js','years.js']){
  vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
}
const {YEARBOOK:book,HISTORY_DATA:legacy}=context.window;
const years=Array.from({length:132},(_,i)=>1895+i);
const byYear=y=>[...book.stories[y],...legacy.filter(e=>e.year===y)
 .map(e=>[e.url,e.region,e.place,e.theme,e.title,e.body])];
test('Each year contains at least seven independently titled records and six geographic perspectives',()=>{
  assert.deepEqual(Object.keys(book.stories).map(Number),years);
  const keys=new Set();
  for(const y of years){
    const items=byYear(y);
    assert.ok(items.length>=7,String(y));
    for(const region of ['中国','日本','美国','欧洲','非洲','澳大利亚']){
      assert.ok(items.some(z=>z[1]===region),y+' '+region);
    }
    for(const record of items){
      assert.ok(record.length===6&&record.every(x=>typeof x==='string'&&x.trim()),String(y));
      const [id,,,,title]=record;
      assert.equal(keys.has(title),false,title);
      keys.add(title);
      const url=id.startsWith('http')?id:book.refs[id]?.[1];
      assert.match(new URL(url).protocol,/^https?:$/);
      assert.ok(items.some(other=>other[1]!==record[1]));
    }
  }
  assert.equal(keys.size,994);
});
test('The first year opens all requested subjects, including a primary newspaper source',()=>{
  const themes=byYear(1895).map(x=>x[3]);
  for(const t of ['公共生活','交通','科学','商业','殖民与独立','文艺','日常'])assert.ok(themes.includes(t));
  assert.ok(book.refs.us3[1].includes('loc.gov'));
  const topics=years.flatMap(byYear).map(x=>x[3]);
  for(const t of ['女性·教育','女性·工作','女性·财产','女性·公共生活']){
    assert.ok(topics.filter(k=>k===t).length>=5,t);
  }
});
test('All series are aligned by year, with explicit gaps and pinned source files',()=>{
  assert.equal(Object.keys(book.names).length,12);
  assert.equal(Object.keys(book.series).length,10);
  for(const [key,record] of Object.entries(book.series)){
    assert.deepEqual(Object.keys(record).sort(),Object.keys(book.names).sort());
    assert.match(book.sources[key],/\/blob\/[a-f0-9]{40}\//);
    for(const a of Object.values(record)){
      assert.equal(a.length,years.length);
      for(const n of a)assert.ok(n===null||Number.isFinite(n));
      if(['pop','lex','children_per_woman_total_fertility','mincpcap_cppp','gdp_pcap'].includes(key)){
        assert.ok(a.every(v=>Number.isFinite(v)&&v>0));
      }
    }
  }
  const study=book.series.mean_years_in_school_women_25_years_and_older.chn;
  assert.equal(study[1940-1895],null);
  assert.ok(study[1980-1895]>0);
  assert.equal(study[2026-1895],null);
});
test('Purchasing power and pay floors preserve units, start dates and missing years',()=>{
  for(const y of years)assert.ok(book.cpi[y]>0&&book.market[y]>0);
  assert.equal(Math.min(...Object.keys(book.wage).map(Number)),1938);
  assert.equal(book.wage[1938],.25);
  assert.equal(book.wage[2009],7.25);
  assert.equal(book.cpi[1895],25);
  assert.equal(book.cpi[2026],1001.3);
  assert.equal((10*book.cpi[2026]/book.cpi[1895]).toFixed(2),'400.52');
});
