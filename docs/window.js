(function chronicle(){
'use strict';
const d=window.YEARBOOK, first=1895,last=2026,years=Array.from({length:last-first+1},(_,i)=>i+first);
const places={中国:[112,34],日本:[139,36],欧洲:[9,49],美国:[-91,39],非洲:[20,4],印度:[79,21],巴西:[-51,-12],澳大利亚:[134,-25],韩国:[127,37],巴拿马:[-80,9],全球:[0,0],北京:[116,40],京都:[135.7,35],香港:[114,22],上海:[121,31],东京:[139,36],大阪:[135,34],斯德哥尔摩:[18,59],瑞典文学院:[18,59],巴黎:[2,49],牛津:[-1,52],纽约:[-74,41],芝加哥:[-88,42],东非:[38,1],华盛顿:[-77,39],维尔茨堡:[10,50],肯尼亚:[38,-1],南非:[25,-30],埃及:[31,27],马里兰:[-77,39],亚的斯亚贝巴:[39,9],太平洋:[-123,32],威尼斯:[12,45],保加利亚:[25,43],卢旺达:[30,-2]};
const fmt=(n,p=2)=>Number.isFinite(n)?n.toLocaleString('zh-CN',{maximumFractionDigits:p}):'缺测';
const safe=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=([name,url])=>`<a target="_blank" rel="noopener noreferrer" href="${safe(url)}">${safe(name)} ↗</a>`;
const dataLink=k=>link(['Gapminder · 原表',d.sources[k]]);
const value=(k,c,y)=>d.series[k][c][y-first];
const price='mincpcap_cppp', work='females_aged_15plus_employment_rate_percent',school='mean_years_in_school_women_25_years_and_older';
const metrics={
 [price]:['家庭人均每日收入或消费','国际元','按 2021 年购买力平价折算。各地调查可能采用收入或消费口径，均值不能当作普通人的工资。'],
 lex:['出生时预期寿命','岁','假设一个人一生都面对此年的分龄死亡率，平均可活多久？这里没有跟踪同一批人。'],
 pop:['人口','人','按资料库的地域划分回溯人口。早期数据依靠历史重建。'],
 children_per_woman_total_fertility:['总和生育率','人','如果这一年的分年龄生育率维持不变，一名女性一生平均生育多少孩子？'],
 gdp_pcap:['人均国内生产总值','国际元','以 2021 年购买力平价折算。产出和家庭拿到的钱是两件事。'],
 [school]:['女性平均受教育年限','年','25 岁及以上女性。1970–2009 有记录，不能把入学率等同于在校年数。'],
 [work]:['女性就业人口比','%','15 岁及以上女性中有工作的人所占比例。涵盖未进入劳动力市场的人作为分母。'],
 wn_bothhouses_c:['议会中的女性席位比例','%','全国议会的女性议席占比，两院合计。部分地区、年份资料不全。'],
 life_expectancy_female:['女性出生时预期寿命','岁','按该年女性分龄死亡率推算的预期寿命。'],
 patent_applications_total:['专利申请量','件','按资料库收录的申请数量比较。申请与授权是两个阶段。']
};
const money=y=>Object.entries(d.wage).filter(([a])=>+a<=y).pop()?.[1];
const themes=['女性','女性·教育','女性·财产','女性·工作','女性·公共生活','交通','科学','文艺','日常','商业','教育','工作','公共生活','殖民与独立','中国','日本','美国','欧洲','非洲','澳大利亚','全部'];
const oldTopics={'文化':'文艺','科技':'科学','从旁听席走进本科班':'女性·教育','第十九条修正案获得批准':'女性·公共生活','一周内的两场典礼':'女性·教育','关上家门，谁多做了家务':'女性·工作','缝纫工的手艺值多少钱':'女性·工作','两百年的工资与工作记录':'女性·工作'};
const items=Object.fromEntries(years.map(y=>{
 const all=d.stories[y].map(([id,r,p,t,h,b])=>{
   let source=link(d.refs[id]);
   if(['nobel','listli'].includes(id))source=link(['诺贝尔奖 · '+y+' 年档案',`https://www.nobelprize.org/prizes/${t==='科学'?'physics':'literature'}/${y}/summary/`])+'　'+source;
   return {y,r,p,t,h,b,source};
 });
 (window.HISTORY_DATA||[]).filter(a=>a.year===y).forEach(a=>all.push({y,r:a.region,p:a.place,t:oldTopics[a.title]||oldTopics[a.theme]||a.theme,h:a.title,b:a.body,source:link([a.source,a.url])}));
 return [y,all];
}));
const archive=Object.values(items).flat();
function views(y){
 const comparison=y>=1905?y-10:y+10,at=(k,c,t=y)=>value(k,c,t);
 const frame=(r,p,k,h,b)=>({y,r,p,t:'统计',h,b,source:dataLink(k),metric:k});
 const mode=y===2026?'预测':'估算';
 const diff=(k,c,unit)=>`与 ${comparison} 年相比，${y} 年${at(k,c)>at(k,c,comparison)?'高出':at(k,c)<at(k,c,comparison)?'低了':'相差'} ${fmt(Math.abs(at(k,c)-at(k,c,comparison)))} ${unit}。`;
 const list=[
 frame('中国','中国','pop',`约 ${fmt(at('pop','chn')/1e8,3)} 亿人`, `按现代地域回溯的中国人口${mode}。${comparison} 年这一数字约为 ${fmt(at('pop','chn',comparison)/1e8,3)} 亿。两点之间相隔十年。`),
 frame('日本','日本','gdp_pcap',`每人分到多少产出？`, `人均 GDP ${mode}为 ${fmt(at('gdp_pcap','jpn'),0)} 国际元。${diff('gdp_pcap','jpn','国际元')}按 2021 年购买力折算。`),
 frame('非洲','肯尼亚',price,'一天的购买力',`家庭日均每人收入或消费${mode}，肯尼亚 ${fmt(at(price,'ken'))}，埃及 ${fmt(at(price,'egy'))}，南非 ${fmt(at(price,'zaf'))} 国际元。采用 2021 年购买力平价，地区内部还有差异。`),
 frame('印度','印度','lex',`新生儿面前的 ${fmt(at('lex','ind'))} 年`,`以当年死亡率推算，印度出生时预期寿命约 ${fmt(at('lex','ind'))} 岁。${diff('lex','ind','岁')}这反映的是当年人口的生存状况。`),
 frame('巴西','巴西','children_per_woman_total_fertility',`一个假想世代会生几个孩子？`,`巴西总和生育率${mode}约为 ${fmt(at('children_per_woman_total_fertility','bra'))}。同一口径下，法国为 ${fmt(at('children_per_woman_total_fertility','fra'))}，澳大利亚为 ${fmt(at('children_per_woman_total_fertility','aus'))}。`),
 frame('欧洲','英国',price,'英吉利海峡两岸',`按 2021 年国际元衡量，英国家庭人均每日收入或消费${mode}约 ${fmt(at(price,'gbr'))}，法国约 ${fmt(at(price,'fra'))}。这里的平均数不会告诉我们贫富差距。`),
 {y,r:'美国',p:'美国',t:'统计',h:'口袋里的十美元',b:`购买同一篮子商品，${y} 年的 10 美元约合 ${comparison} 年的 ${fmt(10*d.cpi[comparison]/d.cpi[y])} 美元。${money(y)?'若按年末联邦最低时薪的原覆盖口径，赚 10 美元需要 '+fmt(10/money(y))+' 小时。':'美国联邦最低时薪序列从 1938 年开始。'}`,source:link(d.refs.cpi)+(money(y)?'　'+link(d.refs.wage):''),metric:'cpi'}
 ];
 if(Number.isFinite(d.market[y]))list.push({y,r:'美国',p:'纽约',t:'统计',h:'一月的股票市场',b:`席勒美国股价序列的一月均值为 ${fmt(d.market[y],3)} 点。${Number.isFinite(d.market[y-1])?'上年一月为 '+fmt(d.market[y-1],3)+' 点。':''}不计分红，早期由历史指数衔接。`,source:link(d.refs.stock)});
 return list;
}
const africanRegions={'埃及':[31,28],'埃塞俄比亚':[38,9],'肯尼亚':[37,0],'南非':[25,-29],'坦桑尼亚':[35,-6],'尼日利亚':[8,9],'加纳':[-1,7],'塞内加尔':[-15,14],'阿尔及利亚':[3,28],'摩洛哥':[-5,32],'突尼斯':[10,35],'乌干达':[32,1],'刚果':[19,-4],'津巴布韦':[30,-19],'苏丹':[30,15],'纳米比亚':[17,-22]};
const pos=s=>{const [a,b]=places[s.p]||africanRegions[s.p.split('·')[0]]||places[s.r]||[0,0];return [Math.round((a+166)/2.38*4+7),Math.round((79-b)/2.38*4+23)]};
function land(){
 const m=document.createElement('canvas');m.width=1240;m.height=560;let c;
 try{c=m.getContext('2d')}catch{}
 if(!c)return '';
 c.scale(2,2);c.fillStyle='#80a69a';
 d.land.forEach((s,j)=>Array.from(s).forEach((n,i)=>{if(n==='1'){c.beginPath();c.arc(7+i*4,23+j*4,1.1,0,Math.PI*2);c.fill()}}));
 return m.toDataURL();
}
const ink=land();
function atlas(a,b){
 const [x,y]=pos(a),[u,v]=pos(b);
 const pin=(i,j,red)=>`<g fill="${red?'#b54227':'#154941'}"><circle cx="${i}" cy="${j}" r="11" opacity=".13"/><circle cx="${i}" cy="${j}" r="4.5" stroke="#fffdf8" stroke-width="1.6"/></g>`;
 return `<svg viewBox="0 0 620 280" role="img" aria-label="${safe(a.p)}与${safe(b.p)}的区域示意"><g fill="none" stroke="#a8bcb1" opacity=".54" stroke-width=".6"><path d="M0 155H620 M0 76H620 M0 234H620 M84 13V259 M286 13V259 M488 13V259" stroke-dasharray="3 5"/><ellipse cx="318" cy="138" rx="297" ry="105" transform="rotate(-9 318 138)"/></g><image href="${ink}" width="620" height="280"/><path d="M${x},${y}Q${(x+u)/2},${Math.max(3,Math.min(y,v)-Math.max(47,Math.abs(u-x)*.27))} ${u},${v}" stroke="#b14b35" stroke-width="1.6" fill="none"/>${pin(x,y,false)}${pin(u,v,true)}</svg><div><span>●　${safe(a.p)}</span><i></i><span>●　${safe(b.p)}</span></div>`;
}
window.mountChronicle=root=>{
 const $=q=>root.querySelector(q);
 const pars=new URLSearchParams(location.hash.split('?')[1]);
 const valid=y=>Number.isInteger(y)&&y>=first&&y<=last;
 let y=valid(+pars.get('year'))?+pars.get('year'):first,primary=0,secondary=1,rows=[],metric=Object.hasOwn(metrics,pars.get('metric'))?pars.get('metric'):price,left=Object.hasOwn(d.names,pars.get('left'))?pars.get('left'):'chn',right=Object.hasOwn(d.names,pars.get('right'))?pars.get('right'):'jpn',topic=themes.includes(pars.get('topic'))?pars.get('topic'):'女性',total=0;
 const match=z=>topic==='全部'||z.r===topic||(z.t.endsWith('·'+topic))||(topic==='女性'?z.t.startsWith(topic):z.t===topic);
 root.className='hw';
 root.innerHTML=`<div class="hwHero"><div><div class="hwLabel">01　/　HISTORY WINDOW</div>
 <h1>同一年，别处呢<span>？</span></h1><div class="hwPick"><input id="hwY" aria-label="输入年份" type="text" inputmode="numeric" maxlength="4" value="${y}"><div><button data-step="-1" aria-label="上一年">←</button><button data-step="1" aria-label="下一年">→</button><button data-act="random">随机一年</button></div></div>
 <div id="hwAlert" role="status"></div></div><div class="hwMap"></div></div>
 <div class="hwScale"><input type="range" id="hwLine" min="1895" max="2026" aria-label="沿时间移动"><div>${[1895,1914,1933,1952,1971,1990,2009,2026].map(t=>`<button style="left:${100*(t-first)/131}%" data-y="${t}">${t}</button>`).join('')}</div></div>
 <div class="hwLinks"><details id="hwAll"><summary>全部 132 年</summary><div>${years.map(t=>`<button data-y="${t}">${t}</button>`).join('')}</div></details><button data-go="hwStories">同年档案 ↓</button><button data-go="hwRoute">主题漫游 ↓</button><button data-go="hwStats">跨年比较 ↓</button><button data-go="hwBill">物价与工时 ↓</button></div>
 <div id="hwPair" aria-live="polite"></div>
 <div id="hwStories"></div>
 <div id="hwRoute"></div>
 <div id="hwStats"></div>
 <div id="hwBill"></div>
 <details class="hwNote"><summary>取材与计算方法　/　查看底表</summary><p>1895–2026 共 132 年。每年的事件按原始文献或机构记录选取，发生在同一年，不代表同时或相互影响。地图只标示大致地区，部分地点共用区域坐标，未绘历史国界。地形来自 ${link(['Natural Earth · world-atlas','https://github.com/topojson/world-atlas'])}。诺奖按归属年收录，不表示发现或发表时间。</p><p>统计按资料库地域口径回溯，含历史重建、插值及预测。2026 年读作估计或预测。资料缺测不补零。Gapminder 数据来自 ${link(['Fast Track','https://github.com/open-numbers/ddf--gapminder--fasttrack'])} 与 ${link(['Systema Globalis','https://github.com/open-numbers/ddf--gapminder--systema_globalis'])}。${link(['详细口径和取材记录','https://github.com/MingTAT/tiny-lab/blob/main/docs/HISTORY.md'])}</p></details>`;
 const jump=id=>$('#'+id)?.scrollIntoView({block:'start'});
 function url(){
 const params=new URLSearchParams({year:y});
 if(primary||secondary!==other(0,1)){params.set('a',primary);params.set('b',secondary)}
 if(metric!==price)params.set('metric',metric);
 if(left!=='chn')params.set('left',left);
 if(right!=='jpn')params.set('right',right);
 if(topic!=='女性')params.set('topic',topic);if(location.hash==='#history-window?'+params)return;
 try{history.replaceState(null,'','#history-window?'+params)}catch{}
 }
 function other(i,start){for(let n=0;n<rows.length;n++){let j=(start+n)%rows.length;if(rows[j].r!==rows[i].r)return j}return i}
 function story(i,pair=false){
 const z=rows[i],count=n=>String(n).padStart(2,'0');
 return `<article><div class="hwEyebrow"><span>${pair?'<b>●</b>':count(i+1)}　${safe(z.p)}</span><span>${z.t==='统计'?(y===2026?'统计预测':'统计估算'):safe(z.t)}</span></div><h3>${safe(z.h)}</h3><p>${safe(z.b)}</p><footer>${z.source}</footer><div class="hwActions"><button data-pin="${i}">${!pair?'与此同时 ↗':i===primary?'与此同时，去另一处 →':'从这里继续 →'}</button>${z.metric?`<button data-from="${i}" data-ref="${z.metric}">跨年比较</button>`:''}</div></article>`;
 }
 function pair(){
 $('.hwMap').innerHTML=atlas(rows[primary],rows[secondary]);
 $('#hwPair').innerHTML=`<div class="hwCards">${story(primary,true)}${story(secondary,true)}</div>`;
 url();
 }
 function change(yr,focus=-1,secondaryId=-1){
 if(!valid(yr)){$('#hwAlert').textContent='请输入 1895 至 2026 之间的整数年份。';$('#hwY').value=y;return}
 y=yr;$('#hwAlert').textContent='';$('#hwY').value=y;$('#hwLine').value=y;
 root.querySelectorAll('[data-step]').forEach(el=>el.disabled=!valid(y+Number(el.dataset.step)));
 root.querySelectorAll('[data-y]').forEach(el=>el.classList.toggle('current',Number(el.dataset.y)===y));
 total=items[y].length;rows=items[y].concat(views(y));
 primary=rows[focus]?focus:0;
 secondary=rows[secondaryId]&&rows[secondaryId].r!==rows[primary].r?secondaryId:other(primary,primary+1);
 pair();
 $('#hwStories').innerHTML=`<div class="hwTitle"><h2>${y}　同年档案</h2><small>${total} 条纪事 · ${rows.length-total} 个统计视角</small></div><div class="hwGrid">${items[y].map((a,i)=>story(i)).join('')}</div><details class="hwNote"><summary>这年的人口、收入和日常开销　＋ ${rows.length-total}</summary><p>统计采用现代地域划分，早期多为历史估计，近年包括预测。${y===2026?'2026 年数据尚非最终值。':''}</p><div class="hwGrid">${rows.slice(total).map((a,i)=>story(i+total)).join('')}</div></details>`;
 route();drawStats();bill();
 }
 function route(){
 url();
 const hits=archive.filter(match);
 let i=hits.findIndex(z=>z.y>=y);if(i<0)i=hits.length;
 const start=Math.max(0,Math.min(i-1,hits.length-4));
 const tiles=hits.slice(start,start+4);
 const entry=z=>`<button data-find="${z.y},${items[z.y].indexOf(z)}">${z.y}　${safe(z.p)}　${safe(z.h)}</button>`;
 $('#hwRoute').innerHTML=`<div class="hwTitle"><h2>沿着一个问题走</h2><small>从 ${y} 前后开始　/　${hits.length} 条</small></div>
 <div class="hwThemes">${themes.map(t=>`<button data-topic="${t}" aria-pressed="${topic===t}">${t}</button>`).join('')}<button data-ref="${price}">收入与生活 →</button></div>
 <div class="hwPath">${tiles.map(z=>`<button data-find="${z.y},${items[z.y].indexOf(z)}"><em>${z.y}</em><small>${safe(z.p)} · ${safe(z.t)}</small>${safe(z.h)}</button>`).join('')}</div>
 <div class="hwTools"><button data-route="-1" ${hits.some(z=>z.y<y)?'':'disabled'}>← 上个年份</button><button data-route="1" ${hits.some(z=>z.y>y)?'':'disabled'}>下个年份 →</button><details><summary>完整主题年表</summary>${hits.map(entry).join('')}</details></div>
 <div class="hwSearch"><input type="search" id="hwQ" maxlength="60" placeholder="搜 132 年的地名、人物和事件" aria-label="搜索全部纪事"><span aria-live="polite"></span><div></div></div>`;
 }
 function drawStats(){
 const active=$('#hwStats').contains(document.activeElement)?document.activeElement.id:'';
 const [label,unit,note]=metrics[metric],line=c=>d.series[metric][c], list=[...line(left),...line(right)].filter(Number.isFinite),lo=Math.min(...list),hi=Math.max(...list);
 const x=i=>i*840/131+5,py=v=>142-(v-lo)/(hi-lo||1)*130;
 const path=(c,col)=>`<path d="${line(c).map((v,i)=>v==null?'':(i&&line(c)[i-1]!=null?'L':'M')+x(i).toFixed(1)+','+py(v).toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="2.2"/>${line(c).map((v,i)=>v!=null&&(i===y-first||(line(c)[i-1]==null&&line(c)[i+1]==null))?`<circle fill="${col}" cx="${x(i)}" cy="${py(v)}" r="4"/>`:'').join('')}`;
 const select=(id,n,vals,k)=>`<select aria-label="${n}" id="${id}">${Object.entries(vals).map(([v,a])=>`<option ${v===k?'selected':''} value="${v}">${Array.isArray(a)?a[0]:a}</option>`).join('')}</select>`;
 const read=c=>`${fmt(value(metric,c,y))}${value(metric,c,y)!=null?' '+unit:''}`;
 $('#hwStats').innerHTML=`<div class="hwTitle"><h2>两地之间，${y} 年</h2>${select('hwMetric','统计指标',metrics,metric)}</div>
 <p>${note} ${dataLink(metric)}</p>
 <div class="hwValues"><label>${select('hwL','第一个地区',d.names,left)}　${read(left)}</label><label>${select('hwR','第二个地区',d.names,right)}　${read(right)}</label></div>
 ${list.length?`<div class="hwPlot"><div>${fmt(hi)} ${unit}</div><svg viewBox="0 0 850 155" preserveAspectRatio="none" role="img" aria-label="1895 到 2026 年${label}变化"><path d="M5 12H845M5 77H845M5 142H845" stroke="#c7d0c9" stroke-dasharray="4 4"/><path d="M${x(y-first)} 0v155" stroke="#79847b"/>${path(left,'#164b47')}${path(right,'#ae462e')}</svg><div>${fmt(lo)} ${unit}</div></div>`:'<p>所选地区均无此指标，请换一个地区或指标。</p>'}
 <input id="hwScrub" type="range" aria-label="跨年比较年份" min="${first}" max="${last}" value="${y}">
 <div class="hwCap"><span>1895</span><b>${y}　${y===2026?'预测或估算':'历史估算与统计'}</b><span>2026</span></div>
 <p>留白处没有数据。统计口径沿用资料库的地区划分，含历史重建和近年预测。</p>
 <details class="hwNote"><summary>查看 12 个地区在 ${y} 年的数值</summary><div class="hwThemes">${Object.keys(d.names).map(c=>`<button data-c="${c}">${d.names[c]}　${read(c)}</button>`).join('')}</div></details>`;
 if(active)document.getElementById(active)?.focus({preventScroll:true});
 url();
 }
 function bill(){
 const amt=$('#hwAmount')?.value??'10',target=+$('#hwTarget')?.value||2026;
 $('#hwBill').innerHTML=`<div class="hwTitle"><h2>同一篮东西，要工作多久？</h2><small>美国　/　${y} → ${target}</small></div><div class="hwTools"><label>${y} 年的美元　<input type="number" min="0" step=".01" id="hwAmount" value="${safe(amt)}"></label><label>比较年份　<select id="hwTarget">${years.map(t=>`<option ${target===t?'selected':''}>${t}</option>`).join('')}</select></label></div><div id="hwResult"></div><p>换算金额 = 原价 × 目标年 CPI ÷ 原年 CPI。1913 年前为历史估算，2026 年为暂估。工时使用年末美国联邦最低时薪的原覆盖口径，忽略税费和州标准。1938 年前不作时薪推算。</p><footer>${link(d.refs.cpi)}　${link(d.refs.wage)}</footer>`;
 compute();
 }
 function compute(){
 const t=+$('#hwTarget').value,amt=$('#hwAmount').valueAsNumber;
 $('#hwResult').innerHTML=!(amt>=0&&Number.isFinite(amt*100))?'请输入有效的非负金额。':[y,t].map(a=>{
 const m=amt*d.cpi[a]/d.cpi[y];return `<div><small>${a}　/　CPI ${fmt(d.cpi[a])}</small><strong>$ ${fmt(m)}</strong>${money(a)?'按 $'+fmt(money(a))+' / 时，约需 '+fmt(m/money(a))+' 小时':'暂无联邦最低时薪'}</div>`}).join('');
 }
 root.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;const a=b.dataset;
 if(a.y){const opened=$('#hwAll').open;$('#hwAll').open=false;change(+a.y);if(opened)root.scrollIntoView({block:'start'})}
 if(a.step)change(y+Number(a.step));
 if(a.act==='random')change(first+((y-first+1+Math.floor(Math.random()*131))%132));
 if(a.go)jump(a.go);
 if(a.pin){const i=+a.pin;secondary=other(i,i===primary?secondary+1:i+1);primary=i;pair();jump('hwPair')}
 if(a.topic){topic=a.topic;route();
 const mapping={'女性·教育':school,'女性·工作':work,'女性·公共生活':'wn_bothhouses_c'};
 if(mapping[topic]){metric=mapping[topic];drawStats()}}
 if(a.find){change(...a.find.split(',').map(Number));jump('hwPair')}
 if(a.route){const ar=archive.filter(z=>match(z)&&(z.y-y)*Number(a.route)>0);
 const z=+a.route<0?ar.at(-1):ar[0];if(z){change(z.y,items[z.y].indexOf(z));jump('hwPair')}}
 if(a.c){right=a.c;drawStats()}
 if(a.ref){
  const countries={'肯尼亚':['ken','egy'],'印度':['ind','chn'],'英国':['gbr','fra'],'巴西':['bra','aus'],'日本':['jpn','chn'],'中国':['chn','jpn']};
  const preset=countries[rows[a.from]?.p];if(preset)[left,right]=preset;
  if(a.ref==='cpi'){jump('hwBill')}else{metric=a.ref;drawStats();jump('hwStats')}}
 };
 root.oninput=e=>{
 const t=e.target;
 if(t.id==='hwLine')change(+t.value);
 if(t.id==='hwQ'){
 const q=t.value.trim().toLowerCase();
 const matches=q?archive.filter(z=>[z.y,z.r,z.p,z.t,z.h,z.b].join(' ').toLowerCase().includes(q)):[];
 $('.hwSearch span').textContent=q?matches.length+' 条':'';
 $('.hwSearch div').innerHTML=matches.map(z=>`<button data-find="${z.y},${items[z.y].indexOf(z)}">${z.y}　${safe(z.p)}　${safe(z.h)}</button>`).join('');
 }
 if(t.id==='hwAmount')compute();
 if(t.id==='hwScrub')$('#hwStats .hwCap b').textContent=t.value;
 };
 root.onchange=e=>{
 const {id,value:v}=e.target;
 if(id==='hwY')change(/^[0-9]{4}$/.test(v)?+v:NaN);
 if(id==='hwScrub'){change(+v);jump('hwStats')}
 if(id==='hwMetric'){metric=v;drawStats()}
 if(id==='hwL'){left=v;drawStats()}
 if(id==='hwR'){right=v;drawStats()}
 if(id==='hwTarget')bill();
 };
 $('#hwY').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
 change(y,Number(pars.get('a')),Number(pars.get('b')));
};
})();
