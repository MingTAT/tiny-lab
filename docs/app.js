(() => {
  'use strict';
  const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q));
  const escape=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const fmt=(n,d=1)=>n===null?'—':n.toLocaleString('zh-CN',{maximumFractionDigits:d});
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const pad=i=>String(i).padStart(2,'0');
  const num=id=>$('#'+id).valueAsNumber;
  const labs=[
    ['history-window','历史之窗','History Window'],
    ['life-exchange','人生交换','The Life Exchange','每一次选择，都有时差。','多赚的钱，要拿多少时间来换？把两种生活并排，再调一调你的偏好。'],
    ['invisible-ladder','隐形阶梯','The Invisible Ladder','站在另一边。','事情没有变。换个位置，你能看到的那一部分，变了。'],
    ['future-self','写给未来','Future Self','夹一封信在时间里。','留下一件你还没有答案的事。等日子走到那一天，再回头看看。'],
    ['price','时间价签','The Price of Everything','这件东西，值几个周末？','一件东西的价格写在标签上。为了买下它，你需要在工作里放进多少时间？'],
    ['angle-machine','视角机器','Angle Machine','再想一遍。','把一个挥之不去的问题，交给五种不同的提问方式。'],
    ['random-rule','随机规则','Random Rule','今天换个玩法。','抽一条很小的规则。试一天，再看它给你带来了什么。']
  ];
  function horizon(index){
    // Contour lines are a decoration; the numerical charts below use the actual inputs.
    const angle=index*19-36,tx=284,ty=96,r=75,sunX=tx+r*Math.cos(angle*Math.PI/180),sunY=ty+r*Math.sin(angle*Math.PI/180);
    const ticks=seq(72,i=>`<path d="M0 -81v${i%6?3:8}" transform="rotate(${i*5})"/>`);
    const ridges=seq(3,j=>seq(17,k=>{
      const points=seq(120,i=>{
        const x=i*4.2,u=x/500,f=index*0.68+j*1.6;
        const y=131+j*15+k*1.7+Math.sin(u*Math.PI)*(-12-j*3+Math.cos(u*8+f+k*.027)*17+Math.sin(u*17-f+k*.034)*9+Math.sin(u*31+f)*4);
        return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(2);
      });
      return `<path d="${points}" opacity="${.18+j*.18-k*.004}"/>`;
    }));
    return `<svg class="lab-art" viewBox="0 0 500 220" fill="none" aria-hidden="true">
      <defs><linearGradient id="inkfade"><stop stop-color="#164b47" stop-opacity="0"/><stop offset=".24" stop-color="#527d75"/><stop offset=".77" stop-color="#164b47"/><stop offset="1" stop-color="#164b47" stop-opacity="0"/></linearGradient></defs>
      <g transform="translate(284 96)" stroke="#78928a" stroke-width=".75">
        <circle r="85" opacity=".5"/><circle r="68" stroke-dasharray="1.3 4"/>${ticks}
        <ellipse rx="172" ry="32" transform="rotate(-14)" opacity=".5"/>
        <ellipse rx="205" ry="24" transform="rotate(-9)" opacity=".3"/>
        <path d="M0 0h-210M0 0V-92" opacity=".4" stroke-dasharray="3 5"/>
        <path d="M0 0H75" transform="rotate(${angle})"/>
        <circle r="2.4" fill="#164b47"/>
      </g>
      <circle cx="${sunX}" cy="${sunY}" r="9" fill="#ae462e"/>
      <g stroke="url(#inkfade)" stroke-width=".85">${ridges}</g>
      <g transform="translate(64 90)" stroke="#446e64" stroke-width=".9"><path d="M-7 0H7M0 -7V7M0 41v7M-4 44h8"/></g>
    </svg>`;
  }
  const panel=(title,body,cls='')=>`<section class="panel ${cls}"><h2>${title}</h2>${body}</section>`;
  const field=(label,id,value,max=1e9,min=0,step='any')=>`<label class="field">${label}<input type="number" inputmode="decimal" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" required></label>`;
  const sign=n=>n>0?'+':'';
  const action=(id,text,cls='')=>`<button type="button" class="${cls}" id="${id}">${text}</button>`;
  let letterTimer,refreshLetters;
  function draw(){
    clearTimeout(letterTimer);refreshLetters=null;
    const index=Math.max(0,labs.findIndex(x=>x[0]===location.hash.slice(1).split('?')[0]));
    const [slug,name,en,title,subtitle]=labs[index];
    document.title=name+' · Tiny Lab';
    $('.chapters').innerHTML=labs.map(([s,t],i)=>`<a href="#${s}" ${s===slug?'aria-current="page"':''}><small>${pad(i+1)}</small>${t}</a>`).join('');
    $('main').innerHTML=index?`<section class="lab-intro"><div><div class="lab-kicker">${pad(index+1)}　/　${en}</div><h1>${title}</h1><p>${subtitle}</p></div>${horizon(index)}</section><div class="study" id="lab"></div>`:'<div id="lab"></div>';
    if(!index){
      if(typeof window.mountChronicle==='function')window.mountChronicle($('#lab'));
      else $('#lab').textContent='历史之窗载入失败。请刷新页面，或检查本地资料文件是否齐全。';
    }else [null,exchange,ladder,letters,price,angle,rule][index]();
  }
  function exchange(){
    const axes=Tiny.planLabels;
    const inputRows=[
      ['income','税后月收入','当地货币',16800,27600],['cost','每月生活成本','当地货币',8400,12200],
      ['travel','通勤往返','小时 / 工作日',0.5,1.5,24],['work','工作','小时 / 工作日',7.5,9,24],
      ['family','家庭陪伴','小时 / 周',18,12,168],['learning','学习机会','0 – 10 分',5,9,10],
      ['growth','职业成长','0 – 10 分',5,10,10],['hours','自由时间','小时 / 周',32,18,168]
    ];
    const misc=[
      ['days','年工作日','天',235,248,365,0,1],['sleep','每日睡眠','小时',8,8,24],
      ['fx','货币换算','每 1 本币折合',1,1,10000,.000001]
    ];
    const defaults=[18,7,5,6,10,14,20,20];
    let weights=defaults.slice(),base=defaults.slice(),drag=-1;
    const row=([k,label,unit,a,b,max=1e9,min=0,step='any'])=>`<div class="plan-line">
      <span>${label}<small>${unit}</small></span>${[a,b].map((v,j)=>`<input type="number" aria-label="${j?'B':'A'} · ${label}" min="${min}" step="${step}" max="${max}" inputmode="decimal" value="${v}" id="${k}${j}" required>`).join('')}</div>`;
    const planName=i=>escape($('#name'+i).value.trim()||(i?'B':'A'));
    const read=i=>Object.fromEntries([...inputRows,...misc].map(([k])=>[k,num(k+i)]));
    const bands=(r,i)=>{
      const items=[['睡眠',r.sleep],['工作与通勤',r.commitment*7/365],['陪伴',r.family*7/365],['自由',r.free*7/365],['其他',r.other]];
      return `<div class="week"><b>${planName(i)}</b><div class="ribbon" role="img" aria-label="${items.map(([s,h])=>s+fmt(h)+' 小时').join('，')}">${items.map(([s,h],j)=>`<i class="ink${j}" style="width:${100*h/168}%" title="${s} ${fmt(h)}h"></i>`).join('')}</div>
        <div class="keys">${items.map(([s,h],j)=>`<span><i class="ink${j}"></i>${s} ${fmt(h)}h</span>`).join('')}</div></div>`;
    };
    const compareRow=(label,a,b,places=1)=>`<div class="plan-line"><span>${label}</span><b>${fmt(a,places)}</b><b>${fmt(b,places)}</b></div>`;
    const headings=()=>`<div class="plan-line head-line"><span></span><strong>A　${planName(0)}</strong><strong>B　${planName(1)}</strong></div>`;
    $('#lab').innerHTML=`<div class="lab-tools"><p class="hint">两组金额均为虚构示例，可直接改写。家庭陪伴与自由时间分开填写。</p>${action('start-over','恢复示例','bare')}</div>
      <div class="lab-pair exchange-pair">${panel('两种生活',`<div class="plan-line head-line"><span>方案名</span><input id="name0" aria-label="方案 A 名称" value="海边小城" maxlength="20"><input id="name1" aria-label="方案 B 名称" value="沿江新城" maxlength="20"></div>
       ${inputRows.map(row).join('')}${misc.map(row).join('')}
       <p class="hint">用同一种货币时，换算填 1。跨币种时，手动填每 1 单位本币能换多少比较货币。后续金额均按比较货币显示。</p>`)}
       ${panel('最不想失去什么？',`<div id="balance" role="status"></div><div class="presets">${action('preset20','自由时间 20%')}${action('preset70','自由时间 70%')}</div>
        <div class="weights">${axes.map((axis,i)=>`<label>${axis}<input type="range" min="0" max="100" step="1" id="w${i}" aria-label="${axis}权重" value="${weights[i]}"><output id="v${i}"></output></label>`).join('')}</div>
        <div class="weight-legend"><span>其他权重按比例调整</span><b id="sum"></b></div><p id="pivot" class="hint"></p>`,'tint')}
      </div>
      <div class="lab-pair">${panel('算一年的账','<div id="economy"></div>')}
        ${panel('每周的 168 小时','<div id="week-plan"></div><p class="hint">「其他」为剩余清醒时间，可包括家务和必要杂事。自己安排的清醒时间包含陪伴、自由与其他三项。</p>')}
      </div>
      <div class="lab-pair">${panel('五年之后',`<div class="fields">${field('共同期初净资产','seed',0,1e12,-1e12)}${field('假设年变动率（%）','rate',0,100,-100)}</div>
        <div id="assets"></div><p class="hint">每年收入和成本按当前输入保持不变。只对年初正资产应用变动率，再把全年结余计入年末。负余额不计利息，仅供比较假设。</p>`)}
        ${panel('偏好的来处','<div id="terms"></div><p class="hint">正值偏 B，负值偏 A。评分仅反映你的输入。</p>')}
      </div>
      <details><summary>时间、资产和偏好如何换算？</summary>
        <p>每年按 365 天。工作和通勤按实际填写的年工作日计算。清醒时间为全年总小时扣除睡眠、工作和通勤，纯自由时间按你填写的每周时数 × 365 ÷ 7。年可支配结余为税后收入减生活成本，乘 12。两种时薪都计入通勤，第一项按税后收入，第二项按结余。分母为零时显示横线。</p>
        <p>收入、陪伴、成长、学习和自由时间越多，得分越高。成本、全年工作和通勤则相反。两种主观评分的差值除以 10，其余维度的差值除以两者绝对值之和，分母最低为 1。乘以各项百分数再相加。你的选择不由这个分数决定。</p>
      </details>`;
    function update(){
      weights.forEach((w,i)=>{
        $('#w'+i).value=w;$('#w'+i).style.setProperty('--fill',w+'%');$('#v'+i).textContent=w+'%';
      });
      $('#sum').textContent='合计 '+weights.reduce((s,v)=>s+v,0)+'%';
      try{
        const [a,b]=[0,1].map(i=>{
          try{return Tiny.annual(read(i),num('seed'),num('rate'))}
          catch(e){throw Error((i?'B':'A')+'　'+e.message)}
        });
        const pref=Tiny.preference(a,b,weights),d=Tiny.trade(a,b),score=+pref.score.toFixed(2);
        const cost=(n,less,more)=>Math.abs(n)<1e-8?'不变':(n>0?more:less)+fmt(Math.abs(n),2)+' 小时';
        const trade=d.gain<.005?'两边全年结余相同。':`${planName(d.richer)}每年多结余 ${fmt(d.gain,2)}。每多结余 100，工作与通勤${cost(d.extraPer100,'减少 ','增加 ')}，纯自由时间${cost(d.lostPer100,'增加 ','减少 ')}。`;
        $('#balance').innerHTML=`<h3>${!score?'两边相当':'偏向 '+(score>0?'B':'A')+'　'+planName(Number(score>0))}<small>${fmt(Math.abs(score),2)} 分</small></h3><p>${trade}</p>`;
        const basis=drag===7?base:weights;
        const scored=p=>Tiny.preference(a,b,Tiny.weightsAt(basis,7,p)).score;
        const flips=Array.from({length:101},(_,i)=>i).filter(i=>Math.sign(+scored(i).toFixed(2))!==Math.sign(score));
        flips.sort((i,j)=>Math.abs(i-weights[7])-Math.abs(j-weights[7]));
        $('#pivot').textContent=flips.length?`按其余权重的当前比例，自由时间调到 ${flips[0]}% 附近，结论就会变化。`:'仅改变自由时间的权重，结论仍然相同。';
        $('#economy').innerHTML=headings()+compareRow('税后年收入',a.income*12,b.income*12,2)+
          compareRow('年可支配结余',a.surplus,b.surplus,2)+compareRow('税后时薪',a.wageHour,b.wageHour,2)+compareRow('可支配时薪',a.netHour,b.netHour,2)+
          compareRow('工作与通勤 · 时',a.commitment,b.commitment)+compareRow('自有清醒 · 时',a.awake,b.awake)+
          compareRow('其中自由 · 时',a.free,b.free)+compareRow('其中陪伴 · 时',a.family,b.family);
        $('#week-plan').innerHTML=bands(a,0)+bands(b,1);
        $('#assets').innerHTML=headings()+seq(5,j=>compareRow('第 '+(j+1)+' 年末',a.assets[j+1],b.assets[j+1],2));
        $('#terms').innerHTML=pref.terms.map((v,i)=>`<div class="term"><span>${axes[i]}</span><div><i style="width:${Math.min(Math.abs(v)*50/Math.max(1,...pref.terms.map(Math.abs)),50)}%;${v<0?'right':'left'}:50%"></i></div><b>${sign(v)}${fmt(v,2)}</b></div>`).join('');
      }catch(e){
        for(const key of ['economy','week-plan','assets','pivot','terms'])$('#'+key).innerHTML='';
        $('#balance').innerHTML=`<p class="problem">${escape(e.message)}</p>`;
      }
    }
    function set(i,value){
      if(i!==drag){drag=i;base=weights.slice()}
      weights=Tiny.weightsAt(base,i,value);update();
    }
    $('#lab').oninput=e=>{
      const w=/^w([0-7])$/.exec(e.target.id);
      if(w)set(+w[1],e.target.valueAsNumber);else update();
    };
    $('#preset20').onclick=()=>set(7,20);$('#preset70').onclick=()=>set(7,70);
    $('#start-over').onclick=exchange;
    update();
  }

  const roles=['一线员工','主管','老板','投资人','政策制定者'];
  const values=['身体与安全','生计保障','履约与信任','效率','财务稳定','公共利益','长期机会'];
  const stories=[
    {name:'一份取消通知',question:'老照片修复项目，要停吗？',
      situation:'一家公司承接了六万张旧照片的数字化修复。做完三分之一，客户要求延期付款。明早，公司要决定项目去留。',
      options:['按约继续','缩小范围再谈','终止项目'],
      clues:[
        ['12 名临时修复员按件计酬，每天工作 9 小时。项目停下来，下个月就没有排班。','连续两周赶工后，4 人报告手腕疼痛。改做质检可以轮换，但按件收入会下降。'],
        ['扫描只用了预算工时的一半。真正卡住的是校色，只有两个人能签字验收。','把团队分成两班，每张照片都能复核，但按原合同到期时还会剩下 8,000 张。'],
        ['账上只有 6 周工资。客户要求 12 周后才付下一笔款，供应商拒绝继续垫资。','单方停工要赔 18 万。客户同意讨论先验收易损底片，按小批次结款，尚未签字。'],
        ['同一批设备和现金还能投入长期馆藏扫描合同，预期回报略低，订单却能排到两年后。','去年旺季的高毛利来自一次性抢救项目。今年已有两家同行闲置设备，转售价格偏低。'],
        ['其中 4,000 张是当地唯一留存的灾前街景，底片已经出现霉斑。另一家机构明年才有档期。','地方可以补助一笔先期保管费，但这一季可用的资金也要覆盖社区就业培训。']
      ],after:'如果你能向第一天的自己递一张纸条，会写下哪一条信息？'},
    {name:'街角书店',question:'这间书店要不要通宵营业？',
      situation:'社区书店收到 310 份联名请求，希望把打烊时间从晚上十点改到次日清晨。',
      options:['维持原状','试开周末夜场','每天通宵'],
      clues:[
        ['末班车在 23:10 开走。夜班补贴 80 元，回家的出租车费约 65 元。','六名店员只有两人愿意轮夜班，第二天都有上午的课程。'],
        ['三场夜读平均 62 人到场，午夜后剩下 9 人。','夜间必须两人值守。按当前班表，周日早晨有三小时缺人。'],
        ['多开一夜要花 900 元。按毛利率算，每晚要多卖 3,000 元的书才能打平。','房东愿意免收第一个月的夜间物业费，但试营业结束后要签一年。'],
        ['同一笔钱可改造隔壁空铺，白天活动座位会多一倍。','旁边一处自习室刚刚结业，经营者说最冷清的时段是凌晨两点到五点。'],
        ['附近两所大学的自习室都在晚上十点关闭。','临街住宅的居民要求夜读散场时控制噪声，夜间公交暂时不会加班。']
      ],after:'如果试开一个月，你会用什么指标决定是否继续？'},
    {name:'旧城巴士',question:'最后一班巴士该等多久？',
      situation:'末班城际列车常常误点。巴士按表发车时，总有旅客错过最后一次换乘。',
      options:['准点发车','最多等十分钟','直到列车抵达'],
      clues:[
        ['你是司机。把车开回车厂后，还要做十五分钟收车检查。','晚到半小时就赶不上员工接驳，回程车费等于两小时工资。'],
        ['车上已有十二人，四人还要转另一条末班线，只有七分钟余量。','过去一个月，列车延误的中位数是九分钟，最长四十三分钟。'],
        ['今晚可以额外派一辆小巴，但固定增开会占用周末加班次的预算。','合约既考核按时发车，也考核跨线换乘，任一不达标都会少收服务费。'],
        ['近一个月有二十晚出现换乘失败，退票高峰在月票到期时。','同一笔预算改为增加早高峰运力，预计能保住更多车票收入。'],
        ['小镇只有这条夜间公共线路，替代出租车费相当于四趟巴士。','七公里外还有一个村落没有晚间交通，正在申请同一笔出行补助。']
      ],after:'把所有人多等的分钟加起来，和让最后一个人也能回家，会得到同一个答案吗？'}
  ];
  function ladder(){
    let scenario=0,role=0,answers=[],verdict='';
    const story=()=>stories[scenario];
    function reset(i){scenario=i;role=0;answers=[];verdict='';update()}
    function update(){
      const s=story(),{shifts,stable}=Tiny.reflections(answers);
      const count=answers.length;
      const available=roles.map((_,i)=>i).filter(i=>!answers.some(a=>a.role===i));
      const tools=`<div class="lab-tools">
       <label>虚构情境　<select id="case" aria-label="更换情境并重置选择">${stories.map((v,i)=>`<option value="${i}" ${scenario===i?'selected':''}>${v.name}</option>`).join('')}</select></label>
       <div class="choices">${count?action('back','退回上一步','bare'):''}${action('again','重来','bare')}</div></div>`;
      const step=count===5?'':`<div class="step">
       <div class="role-rail">${roles.map((v,i)=>`<button class="bare" data-role="${i}" ${(count===0||i===role||!available.includes(i))?'disabled':''} aria-pressed="${i===role}">${!available.includes(i)?'✓ ':''}${v}</button>`).join('')}</div>
       <div class="lab-kicker">${pad(count+1)} / 05　${roles[role]}</div>
       <fieldset><legend>此刻你知道了什么？<small>勾选影响判断的信息</small></legend>
         ${[...s.clues[role],count?'此前的理由已经足够':'这两条信息都不左右我的判断'].map((v,j)=>`<label class="fact"><input type="checkbox" name="clue" value="${j}"><span>${v}</span></label>`).join('')}
       </fieldset>
       <fieldset><legend>你最想守住什么？<small>可多选</small></legend>
         <div class="tags">${values.map(v=>`<label><input name="value" type="checkbox" value="${v}"><span>${v}</span></label>`).join('')}</div>
       </fieldset>
       <label class="field">补上一句自己的理由（可留空）<input type="text" id="reason" maxlength="240" autocomplete="off"></label>
       <p class="problem" role="status" id="need"></p>
       <div class="choices decide">${s.options.map((v,j)=>`<button data-answer="${j}">${v}</button>`).join('')}</div>
      </div>`;
      const review=count!==5?'':`<div class="step review">
        <div class="lab-kicker">复盘　/　05</div>
        <h2>你改变了 ${shifts.length} 次选择</h2>
        <h3>什么改变了你的决定？</h3>
        ${shifts.map(i=>`<p><b>${roles[answers[i-1].role]} → ${roles[answers[i].role]}</b>　${s.options[answers[i-1].choice]} → ${s.options[answers[i].choice]}</p><p>${escape(answers[i].facts.join(' '))} ${escape(answers[i].why)}</p>`).join('')||'<p>五次选择相同。翻一翻判断记录，你在意的理由也始终一样吗？</p>'}
        <h3>每次都保留的价值</h3><p>${stable.length?stable.join('　·　'):'没有哪一项在五轮里都被选中。'}</p>
        <h3>知道全部信息以后，你仍然认同最初的选择吗？</h3>
        <p>最初你选择了「${s.options[answers[0].choice]}」。</p>
        <div class="choices">${['仍然认同','会改变决定','还不确定'].map((v,i)=>`<button data-verdict="${i}">${v}</button>`).join('')}</div>
        <p id="closing" aria-live="polite">${s.after}</p>${action('next','另一个故事 →','mint')}
      </div>`;
      const ledger=answers.map((a,i)=>`<article class="decision">
        <div class="meta">${pad(i+1)}　${roles[a.role]}${shifts.includes(i)?'　·　改变选择':''}</div>
        <h3>${s.options[a.choice]}</h3><p>${escape(a.facts.join(' '))} ${escape(a.why)}</p>
        <p class="hint">${a.values.join('　·　')}</p>
       </article>`).join('');
      $('#lab').innerHTML=tools+`<div class="lab-pair decision-layout"><section class="panel"><h2>${s.question}</h2><p>${s.situation}</p>${step}${review}</section>
        <aside class="panel tint"><h2>判断记录</h2><p class="hint">每次选出依据和价值，再做决定。第一轮之后，你可以指定下一个身份。</p>${ledger||'<div class="first-step">从第一线开始。<br>此后，每一项新信息都可能改变决定。</div>'}
        <p class="hint">记录只留在本页。切换实验或故事时清空。</p></aside></div>`;
      $('#again').onclick=()=>reset(scenario);
      $('#case').onchange=e=>reset(+e.target.value);
      if(count)$('#back').onclick=()=>{role=answers.pop().role;verdict='';update()};
      if(count===5){
        $('#next').onclick=()=>reset((scenario+1)%stories.length);
        all('[data-verdict]').forEach(b=>b.onclick=()=>{
          verdict=b.textContent;
          all('[data-verdict]').forEach(x=>x.setAttribute('aria-pressed',x===b));
          $('#closing').textContent=`${verdict}。${s.after}`;
        });
      }else{
        all('[data-role]').forEach(b=>b.onclick=()=>{role=+b.dataset.role;update()});
        all('[name=clue]').forEach(b=>b.onchange=()=>{
          if(b.checked)all('[name=clue]').forEach(x=>{if((x.value==='2')!==(b.value==='2'))x.checked=false});
        });
        all('[data-answer]').forEach(b=>b.onclick=()=>{
          const facts=all('[name=clue]:checked').map(x=>x.parentNode.textContent);
          const chosen=all('[name=value]:checked').map(x=>x.value);
          if(!facts.length||!chosen.length){$('#need').textContent='先勾选至少一项依据和一项价值，再做决定。';return}
          answers.push({choice:+b.dataset.answer,role,values:chosen,facts,why:$('#reason').value.trim()});
          role=available.find(i=>i!==role);
          update();const el=$('.step');el.setAttribute('tabindex','-1');el.focus({preventScroll:true});
          if(el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'});
        });
      }
    }
    update();
  }

  const STORE='tiny-lab.letters.v1';
  const spans=['30 天','100 天','1 年','5 年','10 年'];
  const questions=['当时担心的事情发生了吗？','当时认为重要的东西，现在还重要吗？','如果重新选择一次，你会怎么做？','你已经忘记了当时的哪些感受？'];
  const date=ms=>new Date(ms).toLocaleString('zh-CN',{hour12:false});
  function letters(){
    const error='本机信箱不可用或记录损坏。请检查浏览器的本地存储权限和剩余空间。';
    let previous=[],timelineOpen=false;
    $('#lab').innerHTML=`<div class="lab-pair letter-layout">${panel('今天，想留下什么？',`
        <textarea id="letter" maxlength="3000" autocomplete="off" spellcheck="false" aria-label="你的信" aria-describedby="privacy" placeholder="今天，我做了一个决定……"></textarea>
        <div class="choices"><select aria-label="多久以后打开" id="span">${Tiny.horizons.map((s,i)=>`<option value="${s}">${spans[i]}后</option>`).join('')}</select>${action('seal','封存这封信','mint')}</div>
        <p class="hint" id="due"></p><details><summary>读原版实验里的 2031 年回信</summary><p>“我不太记得你今天完成了多少，但我记得你开始把想法留下来了。”</p></details>`)}
      ${panel('本机信箱',`<p class="hint" id="privacy">信件、回望和备份都是明文。${location.hostname==='mingtat.github.io'?'mingtat.github.io 下其他项目的脚本也可读取信箱。':'同源网页的脚本也可读取信箱。'}请勿写入敏感信息。只存在当前浏览器。换设备、清除数据或关闭隐私窗口可能丢失，请自行备份。按设备时钟开信，不会发送提醒。</p>
        <div class="choices">${action('export','导出备份')}${action('import','合并备份')}<input type="file" id="file" accept=".json,application/json" hidden></div>
        <p id="status" role="status"></p><div id="inbox"></div>`,'tint')}</div>
        <section class="panel"><div class="lab-tools"><h2>沿着时间读自己</h2>${action('time-notes','生成我的时间轴','bare')}</div><div id="memory"></div></section>`;
    const status=s=>$('#status').textContent=s;
    const read=()=>Tiny.merge([],Tiny.decode(localStorage.getItem(STORE)??Tiny.encode([])));
    function save(notes){
      const text=Tiny.encode(notes);
      if(new Blob([text]).size>4500000)throw Error('信箱已满，请先备份。');
      localStorage.setItem(STORE,text);
      refreshLetters();
    }
    const failure=e=>status(/120|已满|还没有到期|请至少/.test(e.message)?e.message:error);
    function recollections(r){
      return r.answers.map((ans,i)=>ans?`<p><b>${questions[i]}</b></p><p class="letter">${escape(ans)}</p>`:'').join('');
    }
    function timeline(now){
      const t=$('#time-notes');
      t.setAttribute('aria-expanded',String(timelineOpen));
      t.textContent=timelineOpen?'收起时间轴':'生成我的时间轴';
      if(!timelineOpen){$('#memory').innerHTML='<p class="hint">按日期串起写信、到期与每次回望。未到期的信只显示日期。</p>';return}
      const events=Tiny.events(previous,now);
      $('#memory').innerHTML=events.map(e=>{
        const note=previous[e.i];
        const heading=({written:'写下',opened:'到达开信日',review:'再次回望'})[e.kind];
        return `<article class="memory">
          <div class="meta">${date(e.at)}</div>
          <div><b>第 ${pad(e.i+1)} 封　·　${heading}</b>
           ${e.kind==='written'&&note.due>now?'（封存中）':''}
           ${e.kind==='opened'?`<details><summary>读原信</summary><p class="letter">${escape(note.body)}</p></details>`:''}
           ${e.kind==='review'?recollections(e.review):''}
          </div></article>`;
      }).join('')||'<p class="hint">从第一封信开始。</p>';
    }
    function updateDate(){
      $('#due').textContent='现在封存，预计 '+date(Tiny.dueAt(Date.now(),$('#span').value))+' 可以打开。';
    }
    $('#time-notes').onclick=()=>{timelineOpen=!timelineOpen;refreshLetters()};
    function clearInbox(){
      previous=[];$('#inbox').innerHTML='';$('#memory').innerHTML='';
      $('#export').disabled=true;$('#time-notes').disabled=true;status(error);
    }
    refreshLetters=()=>{
      const now=Date.now();updateDate();clearTimeout(letterTimer);
      try{
        const notes=read(),drafts=new Map();
        previous.forEach((n,i)=>{
          const el=$('#open-note'+i);
          if(el)drafts.set(Tiny.noteKey(n),{open:el.open,text:questions.map((_,j)=>$('#response'+i+'-'+j)?.value||'')});
        });
        previous=notes;
        if($('#status').textContent===error)status('');
        $('#export').disabled=!notes.length;$('#time-notes').disabled=!notes.length;
        const pending=notes.find(n=>n.due>now);
        if(pending)letterTimer=setTimeout(refreshLetters,Math.min(pending.due-now+100,2147483647));
        $('#inbox').innerHTML=notes.map((n,i)=>{
          const draft=drafts.get(Tiny.noteKey(n));
          const review=n.reviews.filter(r=>r.at<=now);
          const body=n.due<=now?`<details id="open-note${i}" ${draft?.open?'open':''}>
            <summary>打开 ${date(n.due)} 到期的信</summary>
            <p class="letter original-letter">${escape(n.body)}</p>
            ${review.map((r,k)=>`<details><summary>第 ${k+1} 次回望　${date(r.at)}</summary>${recollections(r)}</details>`).join('')}
            <h3>现在的你，会怎么回答？</h3>
            ${questions.map((q,j)=>`<label class="field">${q}<textarea class="response" id="response${i}-${j}" maxlength="750" autocomplete="off" spellcheck="false">${escape(draft?.text[j]||'')}</textarea></label>`).join('')}
            <button class="mint" data-reflect="${i}">保存这次回望</button>
            <p id="msg${i}" role="status"></p>
          </details>`:`<p>${date(n.due)} 开启</p>`;
          return `<div class="entry"><div class="lab-tools"><div class="meta">${pad(i+1)}　/　${date(n.created)} 写下</div>
           <button class="bare" data-remove="${i}">删除</button></div>${body}</div>`;
        }).join('')||'<p class="hint">还没有来信。</p>';
        all('[data-reflect]').forEach(b=>b.onclick=()=>{
          const i=+b.dataset.reflect;
          try{
            const fresh=read(),id=Tiny.noteKey(notes[i]),at=fresh.findIndex(n=>Tiny.noteKey(n)===id);
            if(at<0){refreshLetters();status('这封信已被移除。');return}
            const fields=questions.map((_,k)=>$('#response'+i+'-'+k));
            fresh[at]=Tiny.addReview(fresh[at],fields.map(f=>f.value),Date.now());
            save(fresh);
            const idx=previous.findIndex(n=>Tiny.noteKey(n)===id);
            if(idx>=0&&$('#msg'+idx)){
              questions.forEach((_,k)=>$('#response'+idx+'-'+k).value='');
              $('#msg'+idx).textContent='已保存。可以在原信下方或时间轴查看。';
            }
          }catch(e){failure(e);$('#msg'+i).textContent=$('#status').textContent}
        });
        all('[data-remove]').forEach(b=>b.onclick=()=>{
          if(!confirm('确定删除这封信和全部回望？删除后无法从本机恢复。'))return;
          try{
            const id=Tiny.noteKey(notes[+b.dataset.remove]);
            save(read().filter(n=>Tiny.noteKey(n)!==id));status('已从本机删除。');
          }catch(e){failure(e)}
        });
        timeline(now);
      }catch{clearInbox()}
    };
    $('#span').onchange=updateDate;
    $('#seal').onclick=()=>{
      if(!$('#letter').value.trim()){status('请先写下一句话。');return}
      try{
        const n=Tiny.makeNote($('#letter').value,$('#span').value,Date.now());
        save(Tiny.merge(read(),[n]));$('#letter').value='';status('已在本机封存。');
      }catch(e){failure(e)}
    };
    $('#export').onclick=()=>{
      try{
        const file=URL.createObjectURL(new Blob([Tiny.encode(read())],{type:'application/json'}));
        const a=document.createElement('a');a.href=file;a.download='tiny-lab-letters.json';a.click();
        setTimeout(()=>URL.revokeObjectURL(file),30000);status('请妥善保管明文备份。');
      }catch(e){failure(e)}
    };
    $('#import').onclick=()=>$('#file').click();
    $('#file').onchange=async e=>{
      const file=e.target.files[0];if(!file)return;
      e.target.value='';
      try{
        if(file.size>5000000)throw Error('过大');
        const decoded=Tiny.decode(await file.text());
        if(!$('#inbox')||!e.target.isConnected)return;
        const current=read(),merged=Tiny.merge(current,decoded);
        const reviews=notes=>notes.reduce((n,x)=>n+x.reviews.length,0);
        save(merged);status(`已合并 ${merged.length-current.length} 封新信、${reviews(merged)-reviews(current)} 次回望。重复记录已跳过。`);
      }catch{if($('#status')&&e.target.isConnected)status('未能合并。请使用本实验导出的 JSON（5 MB 以内），合计不超过 120 封，并检查本地存储。')}
    };
    refreshLetters();
  }

  function price(){
    const full=[
      ['每月收入','pay',18000,1e9,.01],['每月税费总额','tax',1800],['固定生活支出 / 月','fixed',7500],
      ['工作小时 / 月','work',160,744,.01],['通勤往返小时 / 月','travel',20,744],['工作准备小时 / 月','prep',10,744]
    ];
    const extra=[['每次价格','cost',10000],['购买次数 / 年','count',1,10000,1,1],['一工作日按几小时','day',8,24,.01],['一周末可用几小时','weekend',16,48,.01],['每周自由小时','free',28,168,.01]];
    const fields=list=>`<div class="fields">${list.map(d=>field(...d)).join('')}</div>`;
    $('#lab').innerHTML=`<div class="lab-pair">
      ${panel('这张价签写给谁？',`<p class="hint">预填是一台虚构的手机。全部金额都用同一种货币。</p>
       <label class="field">商品或服务<input type="text" id="thing" maxlength="48" value="一台手机"></label>
       ${fields(extra.slice(0,2))}
       <label class="field">可支配时薪怎么算？
        <select id="method"><option value="gross">从税前收入扣税费与固定开支</option><option value="net">从税后收入扣固定开支</option><option value="direct">我知道自己的可支配时薪</option></select></label>
       <div id="income-fields">${fields(full)}</div>
       <div id="hourly-field" hidden>${field('每小时可支配收入','hourly',50,1e9,.000001)}</div>
       <details><summary>一天、一个周末和一年的换算标准</summary>${fields(extra.slice(2))}</details>`)}
      ${panel('你要付出的时间',`<div class="price-switch">${['工作小时','工作日','周末','全年自由时间'].map((v,i)=>`<button data-unit="${i}">${v}</button>`).join('')}</div>
       <div id="price-out" role="status"></div><div id="equiv"></div>`,'tint')}</div>
      ${panel('同一件东西，五种时薪',`<p class="hint">点一个时薪，用它重新算。可切换回收入模式。</p><div id="benchmarks"></div>`)}
      <details><summary>怎样读这张价签？</summary><p>税前模式先减你填的税费总额，税后模式不重复扣税。再扣固定生活支出，除以每月工作、通勤和准备总时数，得到可支配时薪。直接输入时薪时，不再重复扣减。商品价格除以时薪得到等值工作时间。工作日、周末和全年自由时间比例分别用它除以对应小时数。每年按 365 ÷ 7 周。年购买次数只影响全年合计。</p>
       <p>按工作日和周末展示的是等值时间。它不表示你必然要加班，或会实际失去这些周末。税费需自行输入，页面不查税制。</p></details>`;
    let unit=0;
    const units=['小时','个工作日','个周末','%'];
    function update(){
      const method=$('#method').value,direct=method==='direct',gross=method==='gross',p={direct,gross};
      for(const [,id] of [...full,...extra,['','hourly']])p[id]=num(id);
      $('#hourly-field').hidden=!direct;$('#income-fields').hidden=direct;
      $('#tax').parentNode.hidden=!gross;
      all('[data-unit]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.unit===unit));
      const cost=p.cost;
      $('#benchmarks').innerHTML=Number.isFinite(cost)&&cost>=0&&cost<=1e9?[30,50,100,250,500].map(v=>`<button data-wage="${v}"><span>时薪 ${v}</span><strong>${fmt(cost/v,2)} <small>小时</small></strong></button>`).join(''):'';
      all('[data-wage]').forEach(b=>b.onclick=()=>{$('#method').value='direct';$('#hourly').value=b.dataset.wage;update();$('#price-out').scrollIntoView({block:'center'})});
      try{
        const r=Tiny.price(p),values=[r.hours,r.days,r.weekends,r.percent],name=escape($('#thing').value.trim()||'这件东西');
        const show=n=>n>0&&n<.001?'少于 0.001':fmt(n,3);
        $('#price-out').innerHTML=`<p>每买一次「${name}」</p>
          <div class="big-num">${show(values[unit])} <small>${units[unit]}</small></div>
          <p>可支配时薪 ${show(r.hourly)}。${direct?'采用你直接填写的时薪。':`每月可支配 ${fmt(r.net,2)}，工作、通勤和准备共 ${fmt(r.monthly,2)} 小时。`}</p>
          <h3>一年买 ${fmt(p.count)} 次</h3>
          <p>总价 ${fmt(r.totalPrice,2)}，相当于 ${show(r.totalHours)} 小时，占全年自由时间的 ${show(r.totalPercent)}%。</p>
          <div class="meter"><i style="width:${Math.min(100,r.totalPercent)}%"></i></div>
          ${r.totalPercent>100?'<p class="hint">等值工时已超过全年自由时间。</p>':''}`;
        $('#equiv').innerHTML=`<div class="plan-line head-line"><span>折算</span><b>一次</b><b>全年</b></div>`+
          ['小时','工作日','周末','自由时间'].map((label,i)=>`<div class="plan-line"><span>${label}</span><b>${show(values[i])}${i===3?'%':''}</b><b>${show(values[i]*p.count)}${i===3?'%':''}</b></div>`).join('');
      }catch(e){
        $('#price-out').innerHTML=`<p class="problem">${escape(e.message)}</p>`;
        $('#equiv').innerHTML='';
      }
    }
    all('[data-unit]').forEach(b=>b.onclick=()=>{unit=+b.dataset.unit;update()});
    $('#lab').oninput=update;$('#method').onchange=update;update();
  }

  const prompts=[
    ['事实','如果去掉情绪，只剩下哪些可以被观察的事实？'],
    ['反方','一个完全不同意你的人会抓住什么？'],
    ['时间','一年后的你还会认为这件事重要吗？'],
    ['系统','这件事背后可能是哪一个结构在起作用？'],
    ['荒诞','如果把问题夸张十倍，它会变成什么？']
  ];
  function angle(){
    $('#lab').innerHTML=panel('最近在想什么？','<textarea id="thought" aria-label="最近在想什么" placeholder="例如，我最近不知道该把时间放在哪里。" maxlength="600"></textarea><button class="mint" id="run">换五个角度</button><p class="hint">这里的草稿只留在当前页面，切换实验后即清空。</p>')+'<div id="angles" aria-live="polite"></div>';
    $('#run').onclick=()=>{
      const s=$('#thought').value.trim();
      $('#angles').innerHTML=s?`<h3>“${escape(s)}”</h3>`+prompts.map(([topic,q])=>`<div class="ledger"><b>${topic}</b><span>${q}</span></div>`).join(''):'请先写一句话。';
    };
  }
  const rules=[
    '今天做决定前，先写下你真正不想做什么。',
    '今天遇到一个问题时，故意先找一个荒谬答案。',
    '今天所有待办，只允许保留三个。',
    '今天读到一个观点时，先替反方说一句话。',
    '今天不追求完成，只追求留下一个可继续的痕迹。'
  ];
  function rule(){
    $('#lab').innerHTML=panel('今日规则','<h3 aria-live="polite" id="rule"></h3><button id="pick">换一条</button>','tint');
    $('#pick').onclick=()=>{
      const choices=rules.filter(r=>r!==$('#rule').textContent);
      $('#rule').textContent=choices[Math.floor(Math.random()*choices.length)];
    };$('#pick').click();
  }
  window.addEventListener('storage',e=>{if(refreshLetters&&(e.key===STORE||e.key===null))refreshLetters()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&refreshLetters)refreshLetters()});
  window.addEventListener('hashchange',()=>{draw();window.scrollTo(0,0)});
  draw();
})();
