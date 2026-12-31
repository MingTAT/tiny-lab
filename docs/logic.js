/* The maths and storage format are independent of the page. */
(function (root) {
  'use strict';
  const horizons = ['30d','100d','1y','5y','10y'];
  const validDate = ms => Number.isSafeInteger(ms) && ms >= 0 && ms < 253402300800000;
  function dueAt(ms, span) {
    if (!validDate(ms) || !horizons.includes(span)) throw Error('日期或期限不正确。');
    const date = new Date(ms);
    const amount = parseInt(span,10);
    if (span.endsWith('d')) return ms + amount*86400000;
    // Calendar anniversaries in UTC. Feb 29 rolls back to Feb 28.
    const month = date.getUTCMonth();
    date.setUTCFullYear(date.getUTCFullYear()+amount);
    if (month !== date.getUTCMonth()) date.setUTCDate(0);
    return date.getTime();
  }
  function makeNote(body, span, now) {
    if (typeof body !== 'string' || !body.trim() || body.length>3000) {
      throw Error('请写下 1 至 3000 个字符。');
    }
    const due = dueAt(now,span);
    if (!validDate(due)) throw Error('日期超出范围。');
    return {body:body.trim(),span,created:now,due};
  }
  function encode(notes) {
    return JSON.stringify({format:'tiny-lab.letters/1',notes},null,2);
  }
  function decode(text) {
    const data = JSON.parse(text);
    if (!data || data.format!=='tiny-lab.letters/1' || !Array.isArray(data.notes) ||
        data.notes.length>120) throw Error('文件格式或信件数量不正确。');
    return data.notes.map(item=>{
      const note = makeNote(item.body,item.span,item.created);
      if (note.due!==item.due) throw Error('开信日期不一致。');
      return note;
    });
  }
  function merge(current,added) {
    const entries = new Map();
    for (const n of [...current,...added]) entries.set(JSON.stringify([n.created,n.span,n.body]),n);
    if (entries.size>120) throw Error('最多保管 120 封，先导出备份再整理吧。');
    return [...entries.values()].sort((a,b)=>a.due-b.due);
  }
  function validate(n,max,min=0) {
    if (!Number.isFinite(n) || n<min || n>max) throw Error('请检查输入框中的数值。');
    return n;
  }
  function compare(plans, weights) {
    if (plans.length!==2 || weights.length!==5) throw Error('缺少比较条件。');
    const fields=plans.map(p=>[
      validate(p.income,1e9)-validate(p.cost,1e9),
      validate(p.hours,168),
      ...['learning','growth','freedom'].map(k=>validate(p[k],10))
    ]);
    const total=weights.reduce((v,w)=>v+validate(w,10),0);
    if (!total) throw Error('至少给一个维度分配权重。');
    const [a,b] = fields;
    const gap = b.map((v,i)=>v-a[i]);
    const scales = [Math.max(1,Math.abs(a[0])+Math.abs(b[0])),168,10,10,10];
    const contribution = gap.map((d,i)=>100 * d/scales[i] * weights[i]/total);
    return {a,b,gap,contribution,score:contribution.reduce((s,v)=>s+v,0)};
  }
  function price({cost,pay,work,travel,count}) {
    validate(cost,1e8); validate(pay,1e9,1); validate(work,744,1); validate(travel,744); validate(count,10000,1);
    if (work+travel>744) throw Error('工作与通勤合计不能超过一个 31 天月的全部时数。');
    if (!Number.isInteger(count)) throw Error('购买次数请填整数。');
    const hourly=pay/(work+travel);
    return {hourly,hours:cost/hourly,totalHours:cost*count/hourly,totalPrice:cost*count};
  }
  const records = (data,year,theme='') => data.filter(d=>theme?d.theme===theme:d.year===year)
    .sort((a,b)=>a.year-b.year);
  const api={horizons,dueAt,makeNote,encode,decode,merge,compare,price,records};
  if (typeof module!=='undefined' && module.exports) module.exports=api;
  else root.Tiny=api;
})(typeof window!=='undefined'?window:globalThis);
