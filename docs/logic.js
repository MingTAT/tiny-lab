/* Pure functions shared by the page and the Node test suite. */
(function (root) {
  'use strict';
  const horizons = ['30d','100d','1y','5y','10y'];
  const validDate = ms => Number.isSafeInteger(ms) && ms >= 0 && ms < 253402300800000;
  const version = 'tiny-lab.letters/3';
  const message = value => typeof value==='string' && value.length<=3000;
  function dueAt(ms, span) {
    if (!validDate(ms) || !horizons.includes(span)) throw Error('日期或期限不正确。');
    const date = new Date(ms);
    const amount = parseInt(span,10);
    if (span.endsWith('d')) return ms + amount*86400000;
    // Calendar anniversaries in UTC. February 29 becomes February 28.
    const month = date.getUTCMonth();
    date.setUTCFullYear(date.getUTCFullYear()+amount);
    if (month !== date.getUTCMonth()) date.setUTCDate(0);
    return date.getTime();
  }
  function makeNote(body, span, now, snapshot) {
    if (!message(body) || !body.trim()) throw Error('请写下 1 至 3000 个字符。');
    const due = dueAt(now,span);
    if (!validDate(due)) throw Error('日期超出范围。');
    const note={body:body.trim(),span,created:now,due,reviews:[]};
    if(snapshot!==undefined)note.snapshot=cleanDecision(snapshot);
    return note;
  }
  const noteKey = n=>JSON.stringify([n.created,n.span,n.body,n.snapshot]);
  function reflect(note,answers,at,actual) {
    if (!validDate(at) || at<note.due) throw Error('这封信还没有到期。');
    if (!Array.isArray(answers) || answers.length!==4 ||
        !answers.every(v=>typeof v==='string' && v.length<=750) ||
        (!answers.some(v=>v.trim())&&actual===undefined)) throw Error('请至少写下一项回答，每项最多 750 个字符。');
    const review={at,answers:answers.map(v=>v.trim())};
    if(actual!==undefined){
      if(!note.snapshot)throw Error('这封信未附方案。');
      review.actual=cleanActual(actual);
    }
    return review;
  }
  function merge(current,added) {
    const map=new Map();
    for (const note of [...current,...added]) {
      const key=noteKey(note);
      const reviews=new Map();
      for(const item of [...(map.get(key)?.reviews||[]),...note.reviews]){
        reviews.set(JSON.stringify([item.at,item.answers,item.actual]),item);
      }
      if(reviews.size>120)throw Error('每封信最多保留 120 次回望。');
      map.set(key,{...note,reviews:[...reviews.values()].sort((a,b)=>a.at-b.at)});
    }
    if(map.size>120)throw Error('本机信箱最多 120 封，请先导出备份再整理。');
    return [...map.values()].sort((a,b)=>a.due-b.due||a.created-b.created);
  }
  function addReview(note,answers,at,actual) {
    return merge([],[{...note,reviews:[...note.reviews,reflect(note,answers,at,actual)]}])[0];
  }
  function events(notes,now) {
    const entries=[];
    notes.forEach((note,i)=>{
      const push=(at,kind,review)=>entries.push({at,i,kind,review});
      push(note.created,'written');
      if(note.due<=now){
        push(note.due,'opened');
        note.reviews.forEach(r=>{if(r.at<=now)push(r.at,'review',r)});
      }
    });
    return entries.sort((a,b)=>a.at-b.at);
  }
  const encode = notes=>JSON.stringify({format:version,notes},null,2);
  function decode(text) {
    const data=JSON.parse(text);
    if(!data || !['tiny-lab.letters/1','tiny-lab.letters/2',version].includes(data.format) ||
        !Array.isArray(data.notes)||data.notes.length>120) throw Error('备份格式或信件数量不正确。');
    return data.notes.map(item=>{
      const note=makeNote(item.body,item.span,item.created,item.snapshot);
      if(note.due!==item.due) throw Error('开信日期不一致。');
      if(data.format!=='tiny-lab.letters/1' || item.reviews!==undefined){
        if(!Array.isArray(item.reviews)||item.reviews.length>120) throw Error('回望记录格式不正确。');
        note.reviews=item.reviews.map(r=>reflect(note,r.answers,r.at,r.actual));
      }
      return note;
    });
  }
  function field(n,label,max,min=0,whole=false){
    if(!Number.isFinite(n)||n<min||n>max||whole&&!Number.isInteger(n)){
      throw Error(`${label}请填 ${min} 到 ${max} 之间的${whole?'整数':'数字'}。`);
    }
    return n;
  }
  // Integer percentages. Keep the active slider exact. Share the remaining
  // percentage points using largest remainders, in input order for ties.
  function weightsAt(weights,index,percent) {
    if(!Array.isArray(weights)||weights.length<2)throw Error('缺少权重。');
    field(index,'维度',weights.length-1,0,true);
    field(percent,'权重',100,0,true);
    const rest=weights.map((n,i)=>({i,n:field(n,'权重',100,0,true)})).filter(x=>x.i!==index);
    const sum=rest.reduce((a,b)=>a+b.n,0),den=sum||rest.length;
    const out=weights.slice();out[index]=percent;
    let spare=100-percent;
    rest.forEach(x=>{
      const units=(100-percent)*(sum?x.n:1);
      out[x.i]=Math.floor(units/den);spare-=out[x.i];x.remainder=units%den;
    });
    rest.sort((a,b)=>b.remainder-a.remainder||a.i-b.i);
    for(let i=0;i<spare;i++)out[rest[i].i]++;
    return out;
  }
  const planKeys=['income','cost','travel','work','family','learning','growth','hours'];
  const planLabels=['税后月收入','每月生活成本','通勤时间','工作时间','家庭陪伴','学习机会','职业成长','自由时间'];
  function annual(p,initial,rate){
    const fx=field(p.fx,'换算比例',1e4,0.000001);
    const income=fx*field(p.income,'税后月收入',1e9),cost=fx*field(p.cost,'生活成本',1e9);
    const days=field(p.days,'年工作日',365,0,true);
    const work=field(p.work,'每日工作时间',24),travel=field(p.travel,'每日通勤',24);
    const sleep=field(p.sleep,'每日睡眠',24);
    const family=field(p.family,'家庭陪伴',168),hours=field(p.hours,'自由时间',168);
    if(days&&(work+travel+sleep>24))throw Error('一个工作日的工作、通勤和睡眠之和超过了 24 小时。');
    if(days===0&&(work||travel))throw Error('全年不工作时，请将工作和通勤一并改为 0。');
    const week=365/7;
    const annualWork=days*work,annualTravel=days*travel;
    const commitment=annualWork+annualTravel,awake=365*(24-sleep)-commitment;
    const study=field(p.study??0,'每年课外学习时间',8760);
    const other=(awake-study)/week-family-hours;
    if(other< -1e-8)throw Error(`每周陪伴、学习和自由时间合计超出 ${Math.ceil(-other*10)/10} 小时，请避免重复计算。`);
    const surplus=(income-cost)*12;
    const percentage=field(rate,'年变动率',100,-100);
    const assets=[field(initial,'期初净资产',1e12,-1e12)];
    // Cash flow arrives at year-end. Deficits don't earn a return.
    for(let i=0;i<5;i++){
      const prev=assets[i];
      assets.push(prev+Math.max(0,prev)*percentage/100+surplus);
    }
    const axes=[income,cost,annualTravel,annualWork,family,field(p.learning,'学习机会',10),field(p.growth,'职业成长',10),hours];
    return {income,cost,annualWork,annualTravel,commitment,awake,study,family:family*week,free:hours*week,other:Math.max(0,other),
      sleep:sleep*7,axes,surplus,netHour:commitment?surplus/commitment:null,
      wageHour:commitment?income*12/commitment:null,assets};
  }
  function preference(a,b,weights) {
    if(weights.length!==planKeys.length||weights.reduce((t,w)=>t+field(w,'权重',100,0,true),0)!==100)throw Error('八项权重合计应为 100%。');
    const gap=b.axes.map((v,i)=>v-a.axes[i]);
    const terms=gap.map((d,i)=>{
      const denominator=i===5||i===6?10:Math.max(1,Math.abs(a.axes[i])+Math.abs(b.axes[i]));
      return d*([1,2,3].includes(i)?-1:1)*weights[i]/denominator;
    });
    return {gap,terms,score:terms.reduce((sum,v)=>sum+v,0)};
  }
  function trade(a,b) {
    const richer=b.surplus>a.surplus?1:0;
    const [hi,lo]=richer?[b,a]:[a,b];
    const gain=hi.surplus-lo.surplus,extra=hi.commitment-lo.commitment,lost=lo.free-hi.free;
    return {richer,gain,extra,lost,extraPer100:gain?extra*100/gain:null,lostPer100:gain?lost*100/gain:null};
  }
  function price(p) {
    const value=field(p.cost,'商品价格',1e9),count=field(p.count,'年购买次数',10000,1,true);
    const free=field(p.free,'每周自由时间',168,0.01),day=field(p.day,'每日可用工时',24,0.01);
    const weekend=field(p.weekend,'每个周末的可用时间',48,0.01);
    let hourly,net=null,monthly=null;
    if(p.direct){
      hourly=field(p.hourly,'可支配时薪',1e9,0.000001);
    }else{
      const pay=field(p.pay,'月收入',1e9,0.01),tax=p.gross?field(p.tax,'每月税费',1e9):0;
      const fixed=field(p.fixed,'固定生活支出',1e9);
      net=pay-tax-fixed;
      if(net<=0)throw Error('扣除税费和固定开支后没有正结余，无法换算成可支配时薪。');
      monthly=field(p.work,'月工作时数',744,0.01)+field(p.travel,'月通勤',744)+field(p.prep,'月工作准备',744);
      if(monthly*12+free*365/7>24*365)throw Error('工作、通勤、准备与自由时间合计超过全年时数。');
      hourly=net/monthly;
    }
    const hours=value/hourly,totalHours=hours*count;
    return {hourly,net,monthly,hours,totalHours,totalPrice:value*count,days:hours/day,
      weekends:hours/weekend,percent:100*hours/(free*365/7),totalPercent:100*totalHours/(free*365/7)};
  }
  function reflections(answers){
    if(!answers.length)return {shifts:[],stable:[]};
    const shifts=answers.map((a,i)=>i&&a.choice!==answers[i-1].choice?i:-1).filter(i=>i>=0);
    const stable=answers[0].values.filter(v=>answers.every(a=>a.values.includes(v)));
    return {shifts,stable};
  }
  const records=(data,year,theme='')=>data.filter(d=>theme?d.theme===theme:d.year===year).sort((a,b)=>a.year-b.year);
  // Year 1 uses the current monthly pay, cost and rent. Pay rises and price
  // changes compound at subsequent anniversaries. A promotion is a distinct
  // change to the salary level. A gap always comes first within its year.
  function project(p,initial,rate,scenario){
    const base=annual(p,initial,rate);
    if(!scenario||!Array.isArray(scenario.years)||scenario.years.length!==5)throw Error('请逐年填写五年假设。');
    let rent=field(scenario.rent,'已含在生活成本中的月租',p.cost)*p.fx;
    let other=base.cost-rent,pay=base.income;
    const years=[],months=[initial],assets=[initial];
    scenario.years.forEach((row,i)=>{
      const raise=field(row.raise,'例行调薪',100,-100);
      const living=field(row.living,'其他生活成本增幅',100,-100);
      const rentChange=field(row.rentChange,'月租增幅',100,-100);
      const promotion=field(row.promotion,'晋升加薪',100);
      const gap=field(row.gap,'暂时无薪月数',12,0,true);
      if(!i&&(raise||living||rentChange))throw Error('第一年的常规调薪与成本增幅应填零。');
      pay*=(1+raise/100)*(1+promotion/100);
      rent*=1+rentChange/100;
      other*=1+living/100;
      const start=assets[i],returnValue=Math.max(start,0)*rate/100;
      const income=pay*(12-gap),outlay=12*(rent+other),net=income-outlay;
      // The old calculator credits the return once, at the end of the year.
      for(let m=1;m<=12;m++){
        months.push(start+pay*Math.max(0,m-gap)-m*(rent+other)+(m===12?returnValue:0));
      }
      const end=start+returnValue+net;
      assets.push(end);months[months.length-1]=end;
      years.push({income,outlay,net,pay,rent,gap,assets:end});
    });
    return {base,months,assets,years};
  }
  function crossings(a,b){
    const picks=[];
    let leader=0;
    for(let i=1;i<=60;i++){
      const d=b.months[i]-a.months[i],now=Math.abs(d)<.005?0:Math.sign(d);
      if(leader&&now!==leader)picks.push({month:i,catcher:leader===1?0:1,tied:!now});
      leader=now;
    }
    return picks;
  }
  function firstPay(works,present){
    // Monotone goals (preference / terminal assets). Search to one cent.
    let lo=Math.ceil(present*100),hi=1e11;
    if(works(present))return present;
    if(!works(hi/100))return null;
    while(lo<hi){
      const mid=Math.floor((lo+hi)/2);
      if(works(mid/100))hi=mid;
      else lo=mid+1;
    }
    return hi/100;
  }
  function alternatives(plans,initial,rate,assumptions,weights,homeDays){
    const [left,right]=plans.map((p,i)=>project(p,initial,rate,assumptions[i]));
    const b=plans[1];
    const variant=(changes={},override=assumptions[1])=>{
      const probe=project({...b,...changes},initial,rate,override);
      return {score:preference(left.base,probe.base,weights).score,assets:probe.assets[5],
        free:probe.base.free,commitment:probe.base.commitment,family:probe.base.family};
    };
    const noPromotion={...assumptions[1],years:assumptions[1].years.map((v,i)=>i<3?{...v,promotion:0}:v)};
    const days=field(homeDays,'一年一次的探亲天数',365,0,true);
    const saved=Math.min(1,b.travel);
    const delta=saved*b.days*7/365;
    const cap=days*(24-b.sleep)*7/365;
    return {left,right,
      intersections:crossings(left,right),
      payWin:firstPay(amount=>+preference(left.base,annual({...b,income:amount},initial,rate),weights).score.toFixed(2)>0,b.income),
      payMatch:firstPay(amount=>variant({income:amount}).assets>=left.assets[5]-.005,b.income),
      commute:variant({travel:b.travel-saved,hours:b.hours+delta}),
      noPromotion:variant({},noPromotion),
      oneVisit:variant({family:Math.min(cap,b.family)}),baseline:variant()};
  }

  // Explicit allow-lists make old imports safe to render and keep snapshots
  // comparable after export. Never put the form contents in a URL.
  const planFields=['income','cost','fx','work','travel','sleep','family','hours','learning','growth','days','study'];
  const yearFields=['raise','living','rentChange','gap','promotion'];
  const actualFields=['income','outlay','commitment','family','free','study','growth','assets'];
  function takeNumbers(obj,fields){
    if(!obj||Array.isArray(obj)||typeof obj!=='object')throw Error('无法读取假设。');
    return Object.fromEntries(fields.map(k=>[k,field(obj[k],'记录中的数字',1e20,-1e20)]));
  }
  function cleanDecision(s){
    if(!s||![s.plans,s.names,s.assumptions].every(a=>Array.isArray(a)&&a.length===2)||
      !s.names.every(n=>typeof n==='string'&&n.trim()&&n.length<=20)||
      !Array.isArray(s.weights)||!s.weights.every(Number.isInteger)||![0,1,2].includes(s.pick)||
      !message(s.worry)||s.worry.length>750||!message(s.why)||s.why.length>750)
      throw Error('判断快照的内容不完整。');
    const plans=s.plans.map(p=>takeNumbers(p,planFields));
    const assumptions=s.assumptions.map(v=>{
      if(!Array.isArray(v.years)||v.years.length!==5)throw Error('五年假设不完整。');
      return {rent:v.rent,years:v.years.map(y=>takeNumbers(y,yearFields))};
    });
    const results=plans.map((p,i)=>project(p,s.initial,s.rate,assumptions[i]));
    preference(results[0].base,results[1].base,s.weights);
    return {names:[...s.names],plans,assumptions,weights:[...s.weights],pick:s.pick,
      initial:s.initial,rate:s.rate,why:s.why,worry:s.worry,homeDays:field(s.homeDays,'探亲天数',365,0,true)};
  }
  function expected(snapshot,i){
    const p=snapshot.plans[i],sim=project(p,snapshot.initial,snapshot.rate,snapshot.assumptions[i]);
    const {income,outlay,gap,assets}=sim.years[0];
    return {income,outlay,assets,commitment:sim.base.commitment*(12-gap)/12,
      family:sim.base.family,free:sim.base.free,study:p.study,growth:p.growth};
  }
  function cleanActual(a){
    if(!a||![0,1].includes(a.pick)||!a.values)throw Error('请选择要对照的方案。');
    const supplied=actualFields.filter(k=>Object.hasOwn(a.values,k));
    const result=takeNumbers(a.values,supplied);
    for(const k of supplied){
      const hours=['commitment','family','free','study'].includes(k);
      field(result[k],'实际记录',hours?8760:k==='growth'?10:1e20,k==='assets'?-1e20:0);
    }
    if(!supplied.length)throw Error('请至少填写一个实际数字。');
    if(['commitment','family','free','study'].reduce((sum,k)=>sum+(result[k]||0),0)>8760)
      throw Error('实际的四项时间超过一年，请避免重复计算。');
    return {pick:a.pick,values:result};
  }
  function uptake(data,year,target,amount,hour){
    if(!data||!data.cpi||!data.wage)throw Error('需要先载入历史物价表。');
    for(const y of [year,target]){
      field(y,'年份',2026,1895,true);
      if(!Number.isFinite(data.cpi[y])||data.cpi[y]<=0)throw Error('这一年的物价资料缺失。');
    }
    const wage=y=>Object.entries(data.wage).filter(([t,v])=>+t<=y&&v>0&&Number.isFinite(v))
      .sort(([t],[u])=>+u-+t)[0]?.[1]??null;
    const converted=field(amount,'价格',1e9)*data.cpi[target]/data.cpi[year];
    const sourceWage=wage(year);
    const targetWage=hour==null?wage(target):field(hour,'比较年时薪',1e9,.000001);
    return {converted,sourceWage,targetWage,sourceHours:sourceWage?amount/sourceWage:null,
      targetHours:targetWage?converted/targetWage:null};
  }
  function evidence(trace){
    const changes=[];
    trace.forEach((s,i)=>{
      if(i&&s.choice!==trace[i-1].choice)changes.push({...s,from:trace[i-1].choice});
    });
    return changes;
  }
  // Versioned, authenticated portable files via the browser's Web Crypto API.
  const locked='tiny-lab.locked/1';
  const bytes=s=>new TextEncoder().encode(s);
  const base64=b=>{
    let s='';
    for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));
    return btoa(s);
  };
  function fromBase64(s){
    if(typeof s!=='string'||s.length>6100000)throw Error('备份内容不正确。');
    const out=Uint8Array.from(atob(s),c=>c.charCodeAt(0));
    if(base64(out)!==s)throw Error('备份内容不正确。');
    return out;
  }
  function supportsLock(){
    return !!(globalThis.crypto?.subtle&&globalThis.crypto?.getRandomValues);
  }
  async function passkey(password,salt){
    if(!supportsLock())throw Error('请在支持 Web Crypto 的 HTTPS 页面使用加密备份。');
    if(typeof password!=='string'||password.trim().length<10||password.length>256)throw Error('请输入 10 至 256 个字符的备份口令。');
    const pass=await globalThis.crypto.subtle.importKey('raw',bytes(password),'PBKDF2',false,['deriveKey']);
    return globalThis.crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},pass,
      {name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  }
  const cipher=iv=>({name:'AES-GCM',iv,tagLength:128,additionalData:bytes(locked)});
  async function protect(notes,password){
    if(!supportsLock())throw Error('此浏览器不支持加密备份。');
    const salt=globalThis.crypto.getRandomValues(new Uint8Array(16));
    const iv=globalThis.crypto.getRandomValues(new Uint8Array(12));
    const key=await passkey(password,salt);
    const plain=bytes(encode(notes));
    if(plain.length>4500000)throw Error('信箱过大，请整理后重试。');
    const data=await globalThis.crypto.subtle.encrypt(cipher(iv),key,plain);
    return JSON.stringify({format:locked,salt:base64(salt),iv:base64(iv),data:base64(new Uint8Array(data))});
  }
  async function restore(text,password=''){
    if(typeof text!=='string'||text.length>6200000)throw Error('备份文件过大。');
    const obj=JSON.parse(text);
    if(obj?.format!==locked)return decode(text);
    const salt=fromBase64(obj.salt),iv=fromBase64(obj.iv),data=fromBase64(obj.data);
    if(salt.length!==16||iv.length!==12||data.length<16)throw Error('加密备份不完整。');
    const key=await passkey(password,salt);
    const plain=await globalThis.crypto.subtle.decrypt(cipher(iv),key,data);
    return decode(new TextDecoder('utf-8',{fatal:true}).decode(plain));
  }
  function calendar(notes,now){
    const stamp=t=>new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
    const pending=[...new Set(notes.filter(n=>n.due>now).map(n=>n.due))].sort((a,b)=>a-b);
    if(!pending.length)throw Error('没有尚未到期的信。');
    const lines=['BEGIN:VCALENDAR','PRODID:-//Tiny Lab//Letters//ZH','VERSION:2.0','CALSCALE:GREGORIAN'];
    for(const due of pending){
      lines.push('BEGIN:VEVENT',`UID:tiny-${due}@tiny-lab.invalid`,`DTSTAMP:${stamp(now)}`,
        `DTSTART:${stamp(due)}`,'DURATION:PT10M','SUMMARY:Tiny Lab · 读一封信',
        'TRANSP:TRANSPARENT','CLASS:PRIVATE','BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY',
        'DESCRIPTION:Tiny Lab · 读一封信','END:VALARM','END:VEVENT');
    }
    return lines.concat('END:VCALENDAR','').join('\r\n');
  }
  const api={project,crossings,alternatives,expected,cleanDecision,cleanActual,actualFields,uptake,evidence,
    supportsLock,protect,restore,calendar,horizons,dueAt,makeNote,noteKey,encode,decode,merge,events,addReview,
    planKeys,planLabels,weightsAt,annual,preference,trade,reflections,price,records};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.Tiny=api;
})(typeof window!=='undefined'?window:globalThis);
