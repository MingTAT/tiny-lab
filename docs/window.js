(function chronicle(){
'use strict';
const d=window.YEARBOOK, first=1895,last=2026,years=Array.from({length:last-first+1},(_,i)=>i+first);
const places={中国:[112,34],日本:[139,36],欧洲:[9,49],美国:[-91,39],非洲:[20,4],印度:[79,21],巴西:[-51,-12],澳大利亚:[134,-25],韩国:[127,37],巴拿马:[-80,9],全球:[0,0],北京:[116,40],京都:[135.7,35],香港:[114,22],上海:[121,31],东京:[139,36],大阪:[135,34],斯德哥尔摩:[18,59],瑞典文学院:[18,59],巴黎:[2,49],牛津:[-1,52],纽约:[-74,41],芝加哥:[-88,42],东非:[38,1],华盛顿:[-77,39],维尔茨堡:[10,50],肯尼亚:[38,-1],南非:[25,-30],埃及:[31,27],马里兰:[-77,39],亚的斯亚贝巴:[39,9],太平洋:[-123,32],威尼斯:[12,45],保加利亚:[25,43],卢旺达:[30,-2]};
Object.assign(places,{沙特阿拉伯:[45,24],科威特:[48,29],瓜德罗普:[-61,16],格鲁吉亚:[44,42],委内瑞拉:[-67,8],玻利维亚:[-65,-17],古巴:[-79,22],墨西哥:[-102,24],加拿大:[-103,55],海地:[-72,19],牙买加:[-77,18],萨尔瓦多:[-89,14],阿根廷:[-65,-35],秘鲁:[-75,-10],智利:[-71,-34],哥伦比亚:[-74,4],阿富汗:[66,34],越南:[107,16],伊朗:[53,32],巴基斯坦:[69,30],缅甸:[96,22],土耳其:[35,39],哈萨克斯坦:[67,48],阿塞拜疆:[47,40],黎巴嫩:[36,34],叙利亚:[38,35],巴勒斯坦:[35,32],以色列:[35,31],法国:[2,46],德国:[10,51],英国:[-2,54],意大利:[12,42],西班牙:[-4,40],俄罗斯:[38,56],荷兰:[5,52],奥地利:[14,47],芬兰:[26,63],冰岛:[-19,65],爱尔兰:[-8,53],白俄罗斯:[28,53],比利时:[4,51],匈牙利:[19,47],克罗地亚:[16,45],乌克兰:[32,49],立陶宛:[24,55],莫桑比克:[35,-19],泰国:[101,14],新西兰:[172,-41],南美洲:[-60,-15],亚洲:[92,35],印度尼西亚:[112,-7],台湾:[121,24],伊拉克:[44,33],菲律宾:[122,12],瑞士:[8,47],新加坡:[104,1],瑞典:[17,59],挪威:[10,60],波兰:[19,52],葡萄牙:[-8,39],丹麦:[10,56],希腊:[23,38]});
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
const themes=['女性','女性·教育','女性·财产','女性·工作','女性·公共生活','交通','科学','文艺','日常','商业','教育','工作','公共生活','殖民与独立','战争与和平','社会与变迁','世界的连接','女性·家庭','中国','日本','美国','欧洲','非洲','澳大利亚','全部'];
const oldTopics={'文化':'文艺','科技':'科学','从旁听席走进本科班':'女性·教育','第十九条修正案获得批准':'女性·公共生活','一周内的两场典礼':'女性·教育','关上家门，谁多做了家务':'女性·工作','缝纫工的手艺值多少钱':'女性·工作','两百年的工资与工作记录':'女性·工作'};
const items=Object.fromEntries(years.map(y=>{
 const all=d.stories[y].map(([id,r,p,t,h,b])=>{
   let source=link(d.refs[id]);
   if(['nobel','listli'].includes(id))source=link(['诺贝尔奖 · '+y+' 年档案',`https://www.nobelprize.org/prizes/${t==='科学'?'physics':'literature'}/${y}/summary/`])+'　'+source;
   return {y,r,p,t,h,b,source,nobel:['nobel','listli'].includes(id)||/^np20/.test(id)};
 });
 (window.HISTORY_DATA||[]).filter(a=>a.year===y).forEach(a=>all.push({y,r:a.region,p:a.place,t:oldTopics[a.title]||oldTopics[a.theme]||a.theme,h:a.title,b:a.body,source:link([a.source,a.url])}));
 for(const [r,p,t,h,b,ref] of window.CROSSINGS.records[y])all.push({y,r,p,t,h,b,source:link(ref)});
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
 const [congress,seats,dem,rep]=window.CROSSINGS.house[y%2?y:y-1];
 list.push({y,r:'美国',p:'华盛顿',t:'统计',survey:'席位',h:`第 ${congress} 届众议院的席位`,b:`初次选举结果中，${seats} 席里民主党 ${dem} 席，共和党 ${rep} 席。其他党派或空缺见表注。${congress===72?'这一届的补选甚至改变了组院时的多数党。':'这里按届次归年，未随届内人事变动更新。'}`,source:link(['美国众议院 · 党派席次',window.CROSSINGS.partyURL])});
 const [postUrl,rate]=window.RECEIPTS.post,ago=y>first?y-1:y+1;
 const letters=window.RECEIPTS.goods.mail[y];
 list.push({y,r:'美国',p:'美国',t:'统计',survey:'邮资',h:`寄出一封信要 ${Math.round(rate[y]*100)} 美分`,b:`11 月末，标准国内信件首盎司邮资。${ago} 年同期为 ${Math.round(rate[ago]*100)} 美分。${letters?`以当年制造业时薪折算，寄十封信要工作 ${fmt(600*rate[y]/letters.hour)} 分钟。`:'缺少同年工资记录，不推算工时。'}`,source:link(['美国邮政署 · 费率史',postUrl])+(letters?'　'+link(letters.wage):'')});
 if(items[y].length+list.length>=30)return list;
 // A third indicator changes with the evidence available at each date.
 const candidates=[[work,'jpn','usa'],[school,'chn','ind'],['wn_bothhouses_c','aus','gbr'],['life_expectancy_female','deu','fra'],['patent_applications_total','chn','jpn']];
 const pairs=candidates.filter(([k,a,b])=>[at(k,a),at(k,b)].every(Number.isFinite));
 if(pairs.length){
   const [k,a,b]=pairs[(y-first)%pairs.length],[label,unit,note]=metrics[k];
   list.push({...frame(({jpn:'日本',chn:'中国',aus:'澳大利亚',deu:'欧洲'})[a],d.names[a]+'与'+d.names[b],k,label,`${d.names[a]} ${fmt(at(k,a))} ${unit}，${d.names[b]} ${fmt(at(k,b))} ${unit}。${note}`),pair:[a,b]});
 }else{
  const k='lex',country=Object.keys(d.names),deltas=country.map(c=>[c,at(k,c)-at(k,c,ago)]).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
  const [c,dx]=deltas[0];
  const region={deu:'欧洲',gbr:'欧洲',fra:'欧洲',ken:'非洲',egy:'非洲',zaf:'非洲'}[c]||d.names[c];
  list.push({...frame(region,d.names[c],k,`寿命估计变化较大的地方`,`${y} 年与 ${ago} 年相较，所选 12 地中，${d.names[c]}的出生时预期寿命估计变动幅度最大，${dx>0?'高':'低'}约 ${fmt(Math.abs(dx))} 岁。这里只能描述差值，单凭它无法推断战争、疫病或资料修订的影响。`),pair:[c,c==='chn'?'jpn':'chn']});
 }
 return list;
}
const africanRegions={'埃及':[31,28],'埃塞俄比亚':[38,9],'肯尼亚':[37,0],'南非':[25,-29],'坦桑尼亚':[35,-6],'尼日利亚':[8,9],'加纳':[-1,7],'塞内加尔':[-15,14],'阿尔及利亚':[3,28],'摩洛哥':[-5,32],'突尼斯':[10,35],'乌干达':[32,1],'刚果':[19,-4],'津巴布韦':[30,-19],'苏丹':[30,15],'纳米比亚':[17,-22]};
const pos=s=>{const [a,b]=places[s.p]||places[s.p.split('·')[0]]||africanRegions[s.p.split('·')[0]]||places[s.r]||[0,0];return [Math.round((a+166)/2.38*4+7),Math.round((79-b)/2.38*4+23)]};
function land(){
 const m=document.createElement('canvas');m.width=1240;m.height=560;let c;
 try{c=m.getContext('2d')}catch{}
 if(!c)return '';
 c.scale(2,2);c.fillStyle='#80a69a';
 d.land.forEach((s,j)=>Array.from(s).forEach((n,i)=>{if(n==='1'){c.beginPath();c.arc(7+i*4,23+j*4,1.1,0,Math.PI*2);c.fill()}}));
 return m.toDataURL();
}
const ink=typeof document==="undefined"?"":land();
function atlas(a,b){
 const [x,y]=pos(a),[u,v]=pos(b);
 const pin=(i,j,red)=>`<g fill="${red?'#ae462e':'#154941'}"><circle cx="${i}" cy="${j}" r="11" opacity=".13"/><circle cx="${i}" cy="${j}" r="4.5" stroke="#fffdf8" stroke-width="1.6"/></g>`;
 const buttons=regions.concat(['印度','巴西']).map(r=>{
   const [tx,ty]=pos({r,p:''});const tag=r===a.r?'first':r===b.r?'second':'';
   const dy={日本:-9,中国:-10,印度:8,澳大利亚:-6,欧洲:-8,非洲:8,美国:-8,巴西:8}[r];
   return `<button type="button" class="hwMark ${tag}" data-land="${r}" style="left:${(tx/6.2+(r==='日本'?2:r==='中国'?-2:0)).toFixed(1)}%;top:${(ty/2.8+dy).toFixed(1)}%" aria-label="打开${r}，再点换一条" title="${r} · 再点换一条">${r}</button>`
 }).join('');
 return `<aside class="hwChart" aria-label="点击地图地名换一扇窗"><svg viewBox="0 0 620 280" role="img" aria-label="${safe(a.p)}与${safe(b.p)}的区域示意"><g fill="none" stroke="#a8bcb1" opacity=".54" stroke-width=".6"><path d="M0 155H620 M0 76H620 M0 234H620 M84 13V259 M286 13V259 M488 13V259" stroke-dasharray="3 5"/><ellipse cx="318" cy="138" rx="297" ry="105" transform="rotate(-9 318 138)"/></g><image href="${ink}" width="620" height="280"/><path d="M${x},${y}Q${(x+u)/2},${Math.max(3,Math.min(y,v)-Math.max(47,Math.abs(u-x)*.27))} ${u},${v}" stroke="#b14b35" stroke-width="1.6" fill="none"/>${pin(x,y,false)}${pin(u,v,true)}</svg>${buttons}</aside><div><span>●　${safe(a.p)}</span><i></i><span>●　${safe(b.p)}</span></div>`;
}
const dimensions=[
 ['政治与权力','哪些人拥有决定权？',z=>/公共生活|权利|殖民|政党/.test(z.t)||z.survey==='席位'],
 ['经济与商业','钱在哪里流动，风险落到了谁的账上？',z=>/商业|工业|工作|财产/.test(z.t)||z.metric===price||z.metric==='gdp_pcap'],
 ['科学与技术','哪种新能力走进了人的生活？',z=>/科学|医疗|交通|工业|科技/.test(z.t)],
 ['普通人的一天','住在哪里，吃什么，上班要多久？',z=>/日常|工作|城市|交通|教育/.test(z.t)||z.survey==='邮资'||z.metric==='cpi'],
 ['女性与家庭','谁能决定学习、职业和家庭财产？',z=>z.t.startsWith('女性')||z.metric==='children_per_woman_total_fertility'],
 ['艺术与思想','人们在看什么、读什么，相信什么？',z=>/文艺|文化/.test(z.t)],
 ['战争与社会','谁的日常生活突然被打断了？',z=>/社会与变迁|战争|殖民/.test(z.t)],
 ['世界的连接','人的移动、信息和货物，如何抵达另一地？',z=>/连接|交通|殖民/.test(z.t)||z.survey==='邮资']
];
const regions=['中国','日本','美国','非洲','欧洲','澳大利亚'];
// Indexes stay in the original order for old links. Reading order is separate.
function headline(z){
 return z.r==='日本'&&z.t==='交通'?'日本交通':z.nobel?'诺奖档案':'';
}
function entrance(year,rows){
 if(year===1895)return [0,1];
 const order=regions.slice(),a=year-1895;
 const preferred={
   1909:['日本','德国'],1917:['德国','美国'],1922:['日本','欧洲'],1939:['日本','欧洲'],1945:['欧洲','日本'],
   1968:['中国','日本'],1994:['中国','美国'],2008:['中国','日本'],2026:['非洲','中国']
 };
 const [l,r]=preferred[year]||[order[a%6],order[(a+1+Math.floor(a/6)%5)%6]];
 const take=(s,i)=>{const all=rows.filter(z=>(z.r===s||z.p.startsWith(s))&&!headline(z));
  return rows.indexOf(all[i%all.length]||rows.find(z=>z.r===s))};
 const match=(s,pattern)=>rows.findIndex(z=>z.r===s&&pattern.test(z.h));
 const special={
  1909:[match('日本',/鲜味/),match('欧洲',/邮局/)],1917:[match('欧洲',/面包/),take('美国',0)],
  1922:[match('日本',/政治集会/),match('欧洲',/补贴/)],1939:[match('日本',/电影受到/),match('欧洲',/党籍/)],
  1945:[match('欧洲',/兰斯/),match('日本',/旧法/)],1968:[match('中国',/过江/),match('日本',/投币箱/)],
  1994:[match('中国',/劳动法/),match('美国',/秘书/)],2008:[match('中国',/高铁/),match('日本',/孩子/)],
  2026:[match('非洲',/洪水|避难/),match('中国',/沙田/)]
 }[year];
 if(special?.every(i=>i>=0))return special;
 const i=Math.max(0,take(l,Math.floor(a/6))),j=take(r,Math.floor(a/7));
 return [i,j>=0&&rows[j].r!==rows[i].r?j:rows.findIndex(z=>z.r!==rows[i].r)];
}
function market(root,params,go){
 const goods=window.RECEIPTS.goods;
 const labels={eggs:'鸡蛋 · 一打',milk:'牛奶 · 半美制加仑',bread:'白面包 · 一磅',flour:'面粉 · 五磅',bike:'自行车 · 一辆',book:'平装书 · 一本',fare:'纽约地铁 · 单程',mail:'美国国内信件 · 首盎司',house:'美国新建住宅 · 一套'};
 const specific={bike:'两份相隔整整一百年的标价。品牌、配置和销售方式不同，只能比较买下各自那辆车的工时。',house:'取第三季度美国新房成交价中位数。按一个人全额工资相除，不含税费、利息、首付或房屋品质的差异。',eggs:'早期按打计价，近期数据为 A 级大鸡蛋。两者的等级与采样城市可能不同。',milk:'统一换算为半美制加仑。近期是全脂强化奶，历史零售表未细分品质。',book:'对照同一本《消失的地平线》的两次定价，装帧和印次可能不同。'};
 const $=s=>root.querySelector(s),options=(arr,v)=>arr.map(([k,n])=>`<option value="${k}" ${k==v?'selected':''}>${n}</option>`).join('');
 let good=Object.hasOwn(labels,params.get('goods'))?params.get('goods'):'eggs';
 root.innerHTML=`<div class="hwTitle"><h2>一件商品，穿过一百年</h2><select id="hwGood" aria-label="历史商品">${options(Object.entries(labels),good)}</select></div>
 <p>把两张美元价签分别除以当年的制造业时薪。只列同时有价格、工资记录的年份。试试鸡蛋，或比较 1901 年与 2001 年的自行车。</p>
 <div class="hwTools"><label>从　<select id="hwBegin"></select></label><label>到　<select id="hwEnd"></select></label><button id="hwSwap" type="button">对调年份</button></div>
 <div id="hwGoodsResult" aria-live="polite"></div>
 <details class="hwNote"><summary>口径和全部观测点</summary><p>食物优先使用劳工统计局历史年表的制造业时薪。其余样本采用该年 11 月制造业生产与非管理雇员平均时薪，未作季节调整。早期年度值与单月截面存在差异。价签包含原表、广告和单款定价。未扣税和日常支出，以下工时只表示毛工资的等值时间。</p><div id="hwGoodsTable"></div></details>`;
 const a=$('#hwBegin'),b=$('#hwEnd');
 function show(){
  const tab=goods[good],yr=[a.value,b.value],hours=yr.map(k=>tab[k].cost/tab[k].hour);
  const label=n=>n<1?fmt(n*60,2)+' 分钟':fmt(n,3)+' 小时';
  const delta=hours[1]-hours[0], pct=Math.abs(delta/hours[0]*100);
  $('#hwGoodsResult').innerHTML=`<div class="hwCards">${yr.map((k,i)=>{
    const v=tab[k];
    return `<article><div class="hwEyebrow">${k} 年　·　${labels[good]}</div><h3>${label(hours[i])}</h3>
      <div class="hwElapsed"><i style="width:${100*hours[i]/Math.max(...hours)}%"></i></div>
      <p>$${fmt(v.cost,5)} ÷ $${fmt(v.hour,4)}/小时<br>${v.note}<br>${v.basis}</p><footer>${link(v.price)}　${link(v.wage)}</footer>
      <div class="hwActions"><button data-at-year="${k}">读 ${k} 年</button><a href="#price?year=${k}&amp;good=${good}&amp;cost=${v.cost}&amp;hour=${v.hour}">带入时间价签 ↗</a></div></article>`;
   }).join('')}</div>
   <p class="hwDelta">${a.value} → ${b.value}　${delta===0?'折算工时相同':(delta<0?'少工作 ':'多工作 ')+label(Math.abs(delta))+`（${fmt(pct,1)}%）`}</p>
   <p>${specific[good]||'仅比较该品类在所列年份的名义价格与工资，服务或商品品质可能变化。'}下方的物价指数另算一篮商品，单件价格没有用指数反推。</p>`;
 }
 function reset(initial){
   const tab=goods[good],keys=Object.keys(tab);
   const start=Object.hasOwn(tab,initial)?String(initial):keys[0];
   a.innerHTML=options(keys.map(k=>[k,k]),start);
   b.innerHTML=options(keys.map(k=>[k,k]),start===keys.at(-1)?keys[0]:keys.at(-1));
   $('#hwGoodsTable').innerHTML=`<div class="hwScroll"><table><thead><tr><th>年份</th><th>美元</th><th>美元 / 时</th><th>工时</th></tr></thead><tbody>${keys.map(k=>`<tr><td><button data-observation="${k}">${k}</button></td><td>${tab[k].cost}</td><td>${tab[k].hour}</td><td>${fmt(tab[k].cost/tab[k].hour,4)}</td></tr>`).join('')}</tbody></table></div>`;
   show();
 }
 root.onchange=e=>{
   if(e.target.id==='hwGood'){good=e.target.value;reset(a.value)}
   else show();
 };
 root.onclick=e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.id==='hwSwap'){const l=a.value;a.value=b.value;b.value=l;show()}
  if(t.dataset.atYear)go(+t.dataset.atYear);
  if(t.dataset.observation){a.value=t.dataset.observation;show();root.scrollIntoView({block:'start'})}
 };
 reset(params.has('goods')?params.get('year'):null);
}
window.HistoryReader={items,views,entrance,dimensions,headline};
window.mountChronicle=root=>{
 const $=q=>root.querySelector(q);
 const pars=new URLSearchParams(location.hash.split('?')[1]);
 const valid=y=>Number.isInteger(y)&&y>=first&&y<=last;
 let y=valid(+pars.get('year'))?+pars.get('year'):first,primary=0,secondary=1,rows=[],metric=Object.hasOwn(metrics,pars.get('metric'))?pars.get('metric'):price,left=Object.hasOwn(d.names,pars.get('left'))?pars.get('left'):'chn',right=Object.hasOwn(d.names,pars.get('right'))?pars.get('right'):'jpn',topic=themes.includes(pars.get('topic'))?pars.get('topic'):'女性',total=0;
 let lens=/^[0-7]$/.test(pars.get('lens'))?Number(pars.get('lens')):-1;
 const match=z=>topic==='全部'||z.r===topic||(z.t.endsWith('·'+topic))||(topic==='女性'?z.t.startsWith(topic):z.t===topic);
 root.className='hw';
 root.innerHTML=`<div class="hwHero"><div><div class="hwLabel">01　/　HISTORY WINDOW</div>
 <h1>同一年，别处呢<span>？</span></h1><div class="hwPick"><input id="hwY" aria-label="输入年份" type="text" inputmode="numeric" maxlength="4" value="${y}"><div><button data-step="-1" aria-label="上一年">←</button><button data-step="1" aria-label="下一年">→</button><button data-act="random">随机一年</button></div></div>
 <div id="hwAlert" role="status"></div></div><div class="hwMap"></div></div>
 <div class="hwScale"><input type="range" id="hwLine" min="1895" max="2026" aria-label="沿时间移动"><div>${[1895,1914,1933,1952,1971,1990,2009,2026].map(t=>`<button style="left:${100*(t-first)/131}%" data-y="${t}">${t}</button>`).join('')}</div></div>
 <div class="hwLinks"><details id="hwAll"><summary>全部 132 年</summary><div>${years.map(t=>`<button data-y="${t}">${t}</button>`).join('')}</div></details><button data-go="hwStories">同年档案 ↓</button><button data-go="hwRoute">主题漫游 ↓</button><button data-go="hwStats">跨年比较 ↓</button><button data-go="hwBill">等值物价 ↓</button><button data-go="hwGoods">百年价签 ↓</button><button data-who="solo">如果我生在那一年 ↓</button><button data-who="three">三地人生 ↓</button></div>
 <div id="hwPair" aria-live="polite"></div>
 <div id="hwStories"></div>
 <div id="hwRoute"></div>
 <div id="hwStats"></div>
 <section id="hwGoods"></section>
 <div id="hwBill"></div>
 <section id="hwLife"></section>
 <details class="hwNote"><summary>取材与计算方法　/　查看底表</summary><p>1895–2026 共 132 年。每年的事件按原始文献或机构记录选取，发生在同一年，不代表同时或相互影响。地图只标示大致地区，部分地点共用区域坐标，未绘历史国界。地形来自 ${link(['Natural Earth · world-atlas','https://github.com/topojson/world-atlas'])}。诺奖按归属年收录，不表示发现或发表时间。</p><p>统计按资料库地域口径回溯，含历史重建、插值及预测。2026 年读作估计或预测。资料缺测不补零。Gapminder 数据来自 ${link(['Fast Track','https://github.com/open-numbers/ddf--gapminder--fasttrack'])} 与 ${link(['Systema Globalis','https://github.com/open-numbers/ddf--gapminder--systema_globalis'])}。${link(['详细口径和取材记录','https://github.com/MingTAT/tiny-lab/blob/main/docs/HISTORY.md'])}</p></details>`;
 const jump=id=>$('#'+id)?.scrollIntoView({block:'start'});
 function url(){
 const params=new URLSearchParams({year:y});
 const [i,j]=entrance(y,items[y]);if(i!==primary||j!==secondary){params.set('a',primary);params.set('b',secondary)}
 if(pars.get('voyage')==='solo'||pars.get('voyage')==='three')params.set('voyage',pars.get('voyage'));
 if(Object.hasOwn(window.RECEIPTS.goods,pars.get('goods')))params.set('goods',pars.get('goods'));
 if(lens>=0)params.set('lens',lens);
 if(metric!==price)params.set('metric',metric);
 if(left!=='chn')params.set('left',left);
 if(right!=='jpn')params.set('right',right);
 if(topic!=='女性')params.set('topic',topic);if(location.hash==='#history-window?'+params)return;
 try{history.replaceState(null,'','#history-window?'+params)}catch{}
 }
 function other(i,start){for(let n=0;n<rows.length;n++){let j=(start+n)%rows.length;if(rows[j].r!==rows[i].r)return j}return i}
 function story(i,pair=false,number=i+1){
 const z=rows[i],count=n=>String(n).padStart(2,'0');
 return `<article><div class="hwEyebrow"><span>${pair?'<b>●</b>':count(number)}　${safe(z.p)}</span><span>${z.survey?'资料表 · '+z.survey:z.t==='统计'?(y===2026?'统计预测':'统计估算'):safe(z.t)}</span></div><h3>${safe(z.h)}</h3><p>${safe(z.b)}</p><footer>${z.source}</footer><div class="hwActions"><button data-pin="${i}">${!pair?'与此同时 ↗':i===primary?'与此同时，去另一处 →':'从这里继续 →'}</button>${z.metric?`<button data-from="${i}" data-ref="${z.metric}">跨年比较</button>`:''}</div></article>`;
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
 const [leftStart,rightStart]=entrance(y,items[y]);
 primary=rows[focus]?focus:leftStart;
 secondary=rows[secondaryId]&&rows[secondaryId].r!==rows[primary].r?secondaryId:primary===leftStart?rightStart:other(primary,primary+1);
 pair();
 shelves();
 route();drawStats();bill();
 }
function shelves(){
 const marked=z=>lens===-1||dimensions[lens][2](z);
 const ord=rows.map((_,i)=>i).filter(i=>marked(rows[i]));
 const readings=ord.filter(i=>i<total),extra=ord.filter(i=>i>=total);
 const firsts=readings.filter(i=>!headline(rows[i])),special=readings.filter(i=>headline(rows[i]));
 const grid=indices=>`<div class="hwGrid">${indices.map((i,j)=>story(i,false,j+1)).join('')}</div>`;
 const show=(ids,heading,id,note)=>!ids.length?'':`<details class="hwNote" id="${id}" ${lens>=0?'open':''}><summary>${heading}　＋ ${ids.length}</summary><p>${note}</p>${grid(ids)}</details>`;
 const filters=[['全部'],...dimensions].map(([label],j)=>`<button data-lens="${j-1}" aria-pressed="${j-1===lens}">${label}</button>`).join('');
 const guide=lens>=0?dimensions[lens][1]+'　'+readings.length+' 条纪事，'+extra.length+' 个统计视角。':'从八个问题里选一个。切换年份时，它会留在这里。';
 const text=ord.length?guide:'这一年尚缺这个主题的可靠记录。保留空白，仍可在下方主题年表里向前或向后查找。';
 $('#hwStories').innerHTML=`<div class="hwTitle"><h2>${y}　同年档案</h2><small>${total} 条纪事 · ${rows.length-total} 个统计视角</small></div>
 <div class="hwThemes hwLenses" aria-label="八个问题">${filters}</div>
 <div class="hwGuide"><span>${text}</span><div><button data-follow="-1" ${y===first?'disabled':''}>← ${y===first?'起点':y-1}</button><button data-follow="1" ${y===last?'disabled':''}>${y===last?'终点':y+1} →</button></div></div>
 ${grid(firsts)}
 ${show(extra,'从席次、邮资到家庭开销','hwData',`邮资和议会席位使用机构记录。人口、收入等依现代地域划分，早期多为回溯估计，近年包括预测。${y===2026?'2026 年数据尚非最终值。':''}`)}
 ${show(special,'专题原档 · 日本交通与诺奖','hwSpecial','这些专门年表可以连起来读。诺奖按授奖归属年排列，研究、写作或公布可能发生在别的年份。')}`;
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
 if(a.go){
    pars.delete('voyage');pars.delete('goods');if(a.go==='hwGoods')pars.set('goods',$('#hwGood').value);url();jump(a.go);
 }
 if(b.dataset.voyageMode){pars.set('voyage',b.dataset.voyageMode);pars.delete('goods');url()}
 if(a.who){
    pars.set('voyage',a.who);pars.delete('goods');url();
    $('#hwLife [data-vaction="'+a.who+'"]')?.click();jump('hwLife');
 }
 if(a.lens!==undefined){
    lens=+a.lens;shelves();url();
    $('#hwStories [data-lens="'+lens+'"]')?.focus({preventScroll:true});
 }
 if(a.follow){change(y+Number(a.follow));jump('hwStories');$('#hwStories [data-follow="'+a.follow+'"]')?.focus({preventScroll:true})}
 if(a.land){
    const pool=rows.map((z,i)=>i).filter(i=>rows[i].r===a.land).sort((i,j)=>Number(!!headline(rows[i]))-Number(!!headline(rows[j])));
    if(pool.length){
      if(rows[primary].r===a.land)primary=pool[(pool.indexOf(primary)+1)%pool.length];
      else secondary=pool[(pool.indexOf(secondary)+1)%pool.length];
      pair();$('.hwMark[data-land="'+a.land+'"]')?.focus({preventScroll:true});
    }
 }
 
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
  const preset=rows[a.from]?.pair||countries[rows[a.from]?.p];if(preset)[left,right]=preset;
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
 if(id==='hwGood'){pars.set('goods',v);pars.delete('voyage');url()}
 if(id==='hwY')change(/^[0-9]{4}$/.test(v)?+v:NaN);
 if(id==='hwScrub'){change(+v);jump('hwStats')}
 if(id==='hwMetric'){metric=v;drawStats()}
 if(id==='hwL'){left=v;drawStats()}
 if(id==='hwR'){right=v;drawStats()}
 if(id==='hwTarget')bill();
 };
 $('#hwY').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
 const index=k=>/^\d{1,2}$/.test(pars.get(k))?Number(pars.get(k)):-1;
 change(y,index('a'),index('b'));
 const go=(year,index=-1)=>{pars.delete('goods');pars.delete('voyage');change(year,index);jump('hwPair')};
 market($('#hwGoods'),pars,go);
 const mode=pars.get('voyage')==='three'?'three':'solo';
 window.voyage($('#hwLife'),{y,items,views,go,link,safe,mode});
 if(Object.hasOwn(window.RECEIPTS.goods,pars.get('goods')))requestAnimationFrame(()=>jump('hwGoods'));
 else if(['solo','three'].includes(pars.get('voyage')))requestAnimationFrame(()=>jump('hwLife'));
};
})();
