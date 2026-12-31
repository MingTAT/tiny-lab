/* Pure functions shared by the page and the Node test suite. */
(function (root) {
  'use strict';
  const horizons = ['30d','100d','1y','5y','10y'];
  const validDate = ms => Number.isSafeInteger(ms) && ms >= 0 && ms < 253402300800000;
  const version = 'tiny-lab.letters/2';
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
  function makeNote(body, span, now) {
    if (!message(body) || !body.trim()) throw Error('请写下 1 至 3000 个字符。');
    const due = dueAt(now,span);
    if (!validDate(due)) throw Error('日期超出范围。');
    return {body:body.trim(),span,created:now,due,reviews:[]};
  }
  const noteKey = n=>JSON.stringify([n.created,n.span,n.body]);
  function reflect(note,answers,at) {
    if (!validDate(at) || at<note.due) throw Error('这封信还没有到期。');
    if (!Array.isArray(answers) || answers.length!==4 ||
        !answers.every(v=>typeof v==='string' && v.length<=750) ||
        !answers.some(v=>v.trim())) throw Error('请至少写下一项回答，每项最多 750 个字符。');
    return {at,answers:answers.map(v=>v.trim())};
  }
  function merge(current,added) {
    const map=new Map();
    for (const note of [...current,...added]) {
      const key=noteKey(note);
      const reviews=new Map();
      for(const item of [...(map.get(key)?.reviews||[]),...note.reviews]){
        reviews.set(JSON.stringify([item.at,item.answers]),item);
      }
      if(reviews.size>120)throw Error('每封信最多保留 120 次回望。');
      map.set(key,{...note,reviews:[...reviews.values()].sort((a,b)=>a.at-b.at)});
    }
    if(map.size>120)throw Error('本机信箱最多 120 封，请先导出备份再整理。');
    return [...map.values()].sort((a,b)=>a.due-b.due||a.created-b.created);
  }
  function addReview(note,answers,at) {
    return merge([],[{...note,reviews:[...note.reviews,reflect(note,answers,at)]}])[0];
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
    if(!data || !['tiny-lab.letters/1',version].includes(data.format) ||
        !Array.isArray(data.notes)||data.notes.length>120) throw Error('备份格式或信件数量不正确。');
    return data.notes.map(item=>{
      const note=makeNote(item.body,item.span,item.created);
      if(note.due!==item.due) throw Error('开信日期不一致。');
      if(data.format===version || item.reviews!==undefined){
        if(!Array.isArray(item.reviews)||item.reviews.length>120) throw Error('回望记录格式不正确。');
        note.reviews=item.reviews.map(r=>reflect(note,r.answers,r.at));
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
    const other=awake/week-family-hours;
    if(other< -1e-8)throw Error(`每周家庭陪伴和自由时间合计超出 ${Math.ceil(-other*10)/10} 小时，请避免重复计算。`);
    const surplus=(income-cost)*12;
    const percentage=field(rate,'年变动率',100,-100);
    const assets=[field(initial,'期初净资产',1e12,-1e12)];
    // Cash flow arrives at year-end. Deficits don't earn a return.
    for(let i=0;i<5;i++){
      const prev=assets[i];
      assets.push(prev+Math.max(0,prev)*percentage/100+surplus);
    }
    const axes=[income,cost,annualTravel,annualWork,family,field(p.learning,'学习机会',10),field(p.growth,'职业成长',10),hours];
    return {income,cost,annualWork,annualTravel,commitment,awake,family:family*week,free:hours*week,other:Math.max(0,other),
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
  const api={horizons,dueAt,makeNote,noteKey,encode,decode,merge,events,addReview,
    planKeys,planLabels,weightsAt,annual,preference,trade,reflections,price,records};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.Tiny=api;
})(typeof window!=='undefined'?window:globalThis);
