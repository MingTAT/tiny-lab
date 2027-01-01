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
  let pendingDecision=null,pendingReflection='';
  const balanceName=score=>+score.toFixed(2)>0?'偏向 B':+score.toFixed(2)<0?'偏向 A':'相当';
  function compareAssets(x,y,names){
    const all=x.months.concat(y.months);
    const hi=Math.max(...all),lo=Math.min(...all),span=(hi-lo)||1;
    const px=i=>16+9.6*i,py=n=>159-142*(n-lo)/span;
    const curve=(s,color,stroke='')=>`<polyline points="${s.months.map((a,i)=>`${px(i).toFixed(2)},${py(a).toFixed(2)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2.4" ${stroke}/>`+
      s.assets.map((n,i)=>`<circle cx="${px(12*i)}" cy="${py(n)}" r="3.5" fill="${color}"/>`).join('');
    return `<figure class="path-chart"><figcaption><span>━━ A　${names[0]}</span><span>┅┅ B　${names[1]}</span></figcaption>
        <span>${fmt(hi,2)}</span><svg viewBox="0 0 608 175" role="img" aria-label="两种方案 60 个月的净资产变化。逐年数字见下方">
        ${seq(6,i=>`<path d="M${px(i*12)} 9V168" stroke="var(--line)" stroke-dasharray="3 4"/>`)}
        ${lo<0&&hi>0?`<path d="M15 ${py(0)}H595" stroke="var(--muted)"/>`:''}
        ${curve(x,'var(--ink)')}${curve(y,'var(--red)','stroke-dasharray="6 4"')}</svg>
        <span>${fmt(lo,2)}</span><footer>现在${seq(5,i=>`<span>${i+1} 年</span>`)}</footer></figure>`;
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
      ['study','课外学习','小时 / 年',120,220,8760],['days','年工作日','天',235,248,365,0,1],['sleep','每日睡眠','小时',8,8,24],
      ['fx','货币换算','每 1 本币折合',1,1,10000,.000001]
    ];
    const defaults=[18,7,5,6,10,14,20,20];
    let weights=defaults.slice(),base=defaults.slice(),drag=-1;
    const row=([k,label,unit,a,b,max=1e9,min=0,step='any'])=>`<div class="plan-line">
      <span>${label}<small>${unit}</small></span>${[a,b].map((v,j)=>`<input type="number" aria-label="${j?'B':'A'} · ${label}" min="${min}" step="${step}" max="${max}" inputmode="decimal" value="${v}" id="${k}${j}" required>`).join('')}</div>`;
    const planName=i=>escape($('#name'+i).value.trim()||(i?'B':'A'));
    const read=i=>Object.fromEntries([...inputRows,...misc].map(([k])=>[k,val(k+i)]));
    const bands=(r,i)=>{
      const items=[['睡眠',r.sleep],['工作与通勤',r.commitment*7/365],['陪伴',r.family*7/365],['自由',r.free*7/365],['学习',r.study*7/365],['其他',r.other]];
      return `<div class="week"><b>${planName(i)}</b><div class="ribbon" role="img" aria-label="${items.map(([s,h])=>s+fmt(h)+' 小时').join('，')}">${items.map(([s,h],j)=>`<i class="ink${j}" style="width:${100*h/168}%" title="${s} ${fmt(h)}h"></i>`).join('')}</div>
        <div class="keys">${items.map(([s,h],j)=>`<span><i class="ink${j}"></i>${s} ${fmt(h)}h</span>`).join('')}</div></div>`;
    };
    const compareRow=(label,a,b,places=1)=>`<div class="plan-line"><span>${label}</span><b>${fmt(a,places)}</b><b>${fmt(b,places)}</b></div>`;
    const knobs=[['raise','调薪 %'],['promotion','晋升 %'],['living','其他开支 %'],['rentChange','月租 %'],['gap','无薪月数']];
    const activeNames=()=>[0,1].map(i=>$('#name'+i).value.trim()||(i?'B':'A'));
    function timeline(i){
      const tag=i?'B':'A';
      return `<div class="plan-assumptions"><h3>${tag}　<span id="assume${i}"></span></h3>
        <div class="fields">${field('当前月租 · 已含在开支中','rent'+i,0)}${field('第 2 年起每年调薪 %','common-'+i+'-raise',0,100,-100)}
          ${field('第 2 年起其他开支年增 %','common-'+i+'-living',0,100,-100)}
          ${field('第 2 年起月租年增 %','common-'+i+'-rentChange',0,100,-100)}</div>
        <div class="annual-grid"><b>年</b>${knobs.map(([,v])=>`<span>${v}</span>`).join('')}
        ${seq(5,y=>`<b>${y+1}</b>`+knobs.map(([k,v])=>!y&&['raise','living','rentChange'].includes(k)?'<span>—</span>':
          `<input type="number" inputmode="decimal" id="f-${i}-${y}-${k}" aria-label="${tag} 第 ${y+1} 年${v}" min="${['promotion','gap'].includes(k)?0:-100}" max="${k==='gap'?12:100}" step="${k==='gap'?1:'any'}" value="0">`).join(''))}</div>
        <p class="hint" id="assume-summary${i}"></p></div>`;
    }
    const val=(k,def=0)=>num(k)??def;
    function assumption(i){
      return {rent:val('rent'+i),years:Array.from({length:5},(_,y)=>Object.fromEntries(knobs.map(([k])=>
        [k,!y&&['raise','living','rentChange'].includes(k)?0:val(`f-${i}-${y}-${k}`)])))};
    }
    let snapshot=null;
    const headings=()=>`<div class="plan-line head-line"><span></span><strong>A　${planName(0)}</strong><strong>B　${planName(1)}</strong></div>`;
    $('#lab').innerHTML=`<div class="lab-tools"><p class="hint">两组金额都是虚构示例。月薪和年薪可任选一项填写。</p>${action('start-over','恢复示例','bare')}</div>
      <div class="lab-pair exchange-pair">${panel('两种生活',`<div class="plan-line head-line"><span>方案名</span><input id="name0" aria-label="方案 A 名称" value="海边小城" maxlength="20"><input id="name1" aria-label="方案 B 名称" value="沿江新城" maxlength="20"></div>
       ${row(inputRows[0])}${row(['yearPay','税后年收入','与月收入联动',201600,331200,12e9])}${inputRows.slice(1).map(row).join('')}${misc.map(row).join('')}
       <p class="hint">用同一种货币时，换算填 1。跨币种时，手动填每 1 单位本币能换多少比较货币。后续金额均按比较货币显示。</p>`)}
       ${panel('最不想失去什么？',`<div id="balance" role="status"></div><div class="presets">${action('preset20','自由时间 20%')}${action('preset70','自由时间 70%')}</div>
        <div class="weights">${axes.map((axis,i)=>`<label>${axis}<input type="range" min="0" max="100" step="1" id="w${i}" aria-label="${axis}权重" value="${weights[i]}"><output id="v${i}"></output></label>`).join('')}</div>
        <div class="weight-legend"><span>其他权重按比例调整</span><b id="sum"></b></div><p id="pivot" class="hint"></p>`,'tint')}
      </div>
      <div class="lab-pair">${panel('日常收支 · 全年在职','<div id="economy"></div>')}
        ${panel('每周的 168 小时','<div id="week-plan"></div><p class="hint">「其他」为剩余清醒时间，可包括家务和必要杂事。自己安排的清醒时间包含陪伴、学习、自由与其他。请勿把工作内的培训重复计入。</p>')}
      </div>
      ${panel('哪些事会改变五年后的结果？',`<p class="hint">默认两份收入和成本都不变。选一组假设，或给每年单独填数字。换假设会重置下方的月租和逐年输入。</p>
        <div class="choices matrix-picks">
        <button data-plan="steady">维持现状</button><button data-plan="switch">B 空窗四个月，第 3 年晋升</button>
        <button data-plan="rent">B 的房租每年涨 8%</button><button data-plan="slow">B 空窗四个月，三年未晋升</button></div>
        <div class="lab-pair assumptions">${timeline(0)}${timeline(1)}</div>
        <p class="hint">前三个年增输入会统一改写第 2 至 5 年对应列，改完可单独微调。升职调薪与例行调薪叠乘，工资和租金的调整延续到以后各年。无薪期从该年一月起算，生活成本照付。</p>`,'future-options')}
      <div class="lab-pair">${panel('五年之后',`<div class="fields">${field('共同期初净资产','seed',0,1e12,-1e12)}${field('假设年变动率（%）','rate',0,100,-100)}</div>
        <div id="assets"></div><p class="hint">按比较货币计。每年年末计入年初正余额的变动，再加当年实际结余。负余额不计利息。</p>`)}
        ${panel('如果只改一件事',`<p class="hint">每次从当前方案 B 出发。偏好按日常生活打分，净资产另计调薪、开支和空窗期。</p>
          ${field('B 每年只探亲一次，每次天数','home-days',7,365,0,1)}
          <div id="what-if"></div>`,'tint')}
      </div>
      <div class="lab-pair">
        ${panel('偏好的来处','<div id="terms"></div><p class="hint">正值偏 B，负值偏 A。改变主观成长评分不会替你预言涨薪。请把收入变化填进上方逐年假设。</p>')}
        ${panel('一年以后，看看自己猜对了什么',`<p class="hint">把偏好、两种生活和逐年假设一起带到「写给未来」。打开草稿后还需亲手封存，输入的数字不会出现在网址里。</p>
          <label class="field">今天的判断<select id="life-pick"><option value="0">选 A</option><option value="1">选 B</option><option value="2" selected>尚未决定</option></select></label>
          <label class="field">我为什么这样选？<textarea id="life-why" class="response" maxlength="750" placeholder="哪条假设最能左右这次决定？"></textarea></label>
          <label class="field">我最担心的事<textarea id="life-worry" class="response" maxlength="750" placeholder="如果一年后它没发生，我会怎么想？"></textarea></label>
          ${action('life-seal','带着我的判断去写信 →','mint')}<p role="status" id="life-status" class="hint"></p>`)}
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
        const plans=[read(0),read(1)];
        const [a,b]=[0,1].map(i=>{
          try{return Tiny.annual(plans[i],num('seed'),num('rate'))}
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
          compareRow('其中自由 · 时',a.free,b.free)+compareRow('其中陪伴 · 时',a.family,b.family)+compareRow('其中学习 · 时',a.study,b.study);
        $('#week-plan').innerHTML=bands(a,0)+bands(b,1);
        const assumptions=[0,1].map(assumption),homeDays=val('home-days',7);
        const calc=Tiny.alternatives(plans,num('seed'),num('rate'),assumptions,weights,homeDays);
        const {left,right,intersections,payWin,payMatch,baseline,commute,noPromotion,oneVisit}=calc;
        const names=[planName(0),planName(1)];
        [left,right].forEach((run,i)=>{
          $('#assume'+i).textContent=activeNames()[i];
          $('#assume-summary'+i).textContent=`第一年实际收入 ${fmt(run.years[0].income,2)}，第五年月薪 ${fmt(run.years[4].pay,2)}、月租 ${fmt(run.years[4].rent,2)}，按比较货币计。`;
        });
        const paths=intersections.map(c=>`第 ${c.month} 个月，${c.catcher?'B':'A'} ${c.tied?'追平':'反超'}`);
        const last=right.assets[5]-left.assets[5];
        const detailOpen=$('#annual-ledger')?.open;
        $('#assets').innerHTML=`<h3>${Math.abs(last)<.005?'第五年末两地相当':`第五年末 ${last>0?'B':'A'} 多 ${fmt(Math.abs(last),2)}`}</h3>
          <p id="crossing" class="hint">${paths.length?paths.join('。')+'。':left.months.every((v,i)=>Math.abs(v-right.months[i])<.005)?'60 个月的净资产相同。':'五年内未发生追平或反超。'}</p>
          ${compareAssets(left,right,names)}${headings()}${seq(5,j=>compareRow('第 '+(j+1)+' 年末',left.assets[j+1],right.assets[j+1],2))}
          <details id="annual-ledger" ${detailOpen?'open':''}><summary>逐年看收入、开支和结余</summary>${headings()}
          ${seq(5,i=>[['income','收入'],['outlay','生活费'],['net','结余']].map(([key,desc])=>compareRow('第 '+(i+1)+' 年'+desc,left.years[i][key],right.years[i][key],2)).join(''))}</details>`;
        const threshold=(amount,win)=>amount===null?
          `${win?'仅加薪无法让偏好转向 B':'在可填范围内 B 仍无法追平'}。`:
          amount===plans[1].income?`当前已${win?'偏向 B':'达到或超过 A'}。`:
          `月薪至少 ${fmt(amount,2)}，约需多 ${fmt(amount-plans[1].income,2)}${plans[1].income>0?'（+'+fmt(100*(amount/plans[1].income-1),2)+'%）':''}。`;
        const verdict=v=>`结果${balanceName(v.score)}，B − A 为 ${fmt(v.score,2)} 分。`;
        const block=(q,line)=>`<div class="probe"><h3>${q}</h3><p>${line}</p></div>`;
        const released=commute.free-baseline.free,delta=noPromotion.assets-baseline.assets;
        $('#what-if').innerHTML=block('B 的起薪提高多少会选它？',threshold(payWin,true)+'按 B 当地税后月薪，只改收入项。')+
          block('第五年末要追平 A 呢？',threshold(payMatch,false)+'仍沿用上方逐年变化。')+
          block('每天少通勤一小时',`最多减至零，省下的时间都用于自己。B 每年多 ${fmt(released)} 小时自由时间。${verdict(commute)}`)+
          block('前三年都没升职',`保留例行调薪，删去前三年的晋升加薪。B 五年后有 ${fmt(noPromotion.assets,2)}，较当前假设${Math.abs(delta)<.005?'无变化':(delta>0?'增加 ':'减少 ')+fmt(Math.abs(delta),2)}。`)+
          block('每年只能回家一次',`陪伴时间最多按 ${homeDays} 天的清醒时间计，剩余小时归入其他。B 每年少 ${fmt(baseline.family-oneVisit.family)} 小时陪伴。${verdict(oneVisit)}`);
        snapshot={names:activeNames(),plans,weights:weights.slice(),assumptions,initial:num('seed'),rate:num('rate'),homeDays};
        $('#life-status').textContent='';
        $('#life-seal').disabled=false;
        $('#terms').innerHTML=pref.terms.map((v,i)=>`<div class="term"><span>${axes[i]}</span><div><i style="width:${Math.min(Math.abs(v)*50/Math.max(1,...pref.terms.map(Math.abs)),50)}%;${v<0?'right':'left'}:50%"></i></div><b>${sign(v)}${fmt(v,2)}</b></div>`).join('');
      }catch(e){
        snapshot=null;$('#life-seal').disabled=true;$('#life-status').textContent=e.message;
        for(const key of ['economy','week-plan','assets','pivot','terms','what-if','assume-summary0','assume-summary1'])$('#'+key).innerHTML='';
        $('#balance').innerHTML=`<p class="problem">${escape(e.message)}</p>`;
      }
    }
    function set(i,value){
      if(i!==drag){drag=i;base=weights.slice()}
      weights=Tiny.weightsAt(base,i,value);update();
    }
    function setMulti(i,k,n){
      for(let y=1;y<5;y++)$('#f-'+i+'-'+y+'-'+k).value=n;
    }
    all('[data-plan]').forEach(btn=>btn.onclick=()=>{
      const kind=btn.dataset.plan;
      all('.annual-grid input, .plan-assumptions .fields input').forEach(el=>el.value=0);
      const apply=(k,n)=>{$('#common-1-'+k).value=n;setMulti(1,k,n)};
      if(kind==='rent'){
        $('#rent1').value=Math.max(0,(num('cost1')||0)/2);
        apply('rentChange',8);
      }
      if(kind==='switch'||kind==='slow'){
        $('#f-1-0-gap').value=4;
        apply('raise',2);
        if(kind==='switch')$('#f-1-2-promotion').value=12;
      }
      all('[data-plan]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
      update();
    });
    $('#lab').oninput=e=>{
      const id=e.target.id;
      if(id.startsWith('life-'))return;
      const match=/^common-([01])-(.+)$/.exec(id);
      if(match)setMulti(+match[1],match[2],e.target.value);
      const row=/^f-([01])-[1-4]-(raise|rentChange|living)$/.exec(id);
      if(row){
        const common=$('#common-'+row[1]+'-'+row[2]);
        common.value='';common.placeholder='按年填写';
      }
      if(/^f-|^common-|^rent[01]/.test(id))all('[data-plan]').forEach(b=>b.setAttribute('aria-pressed',false));
      const sync=/^(income|yearPay)([01])$/.exec(id);
      if(sync){
        const yearly=sync[1]==='yearPay',v=e.target.valueAsNumber;
        $('#'+(yearly?'income':'yearPay')+sync[2]).value=Number.isFinite(v)?(yearly?v/12:+(v*12).toFixed(8)):'';
      }
      const w=/^w([0-7])$/.exec(id);
      if(w)set(+w[1],e.target.valueAsNumber);else update();
    };
    $('#life-seal').onclick=()=>{
      update();
      if(!snapshot)return;
      try{
        pendingDecision=Tiny.cleanDecision({...snapshot,pick:+$('#life-pick').value,
          why:$('#life-why').value.trim(),worry:$('#life-worry').value.trim()});
        location.hash='future-self';
      }catch(err){$('#life-status').textContent=err.message}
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
      ],after:'把所有人多等的分钟加起来，和让最后一个人也能回家，会得到同一个答案吗？'},
    {name:'最后一张工牌',question:'订单减少，要裁掉一部分员工吗？',
      situation:'一间做展览道具的工厂有 80 名员工。大客户取消两场展览，经理明早要向全厂宣布安排。',
      options:["裁掉十二人","全员暂时缩短工时","保留薪酬和岗位"],
      clues:[
        ["你入职不到一年，合同写明你的岗位有可能被撤掉。","同组有三人是家里唯一有收入的人，每周少上一天班也难以支付房租。"],
        ["十二个拟撤岗位里，六人会操作新设备。下一份订单要用到这种设备。","两位资深师傅愿意带徒弟。培训要两个月，期间可接小额维修单。"],
        ["维持现状还能支付十周工资。十二人的补偿款需要现在付清，前四周现金流更紧。","如果全员改上四天班，储备金可撑十三周。新客户最早在第十二周签约。"],
        ["可以动用一笔原本用于开新店的资金，相当于全厂两个月的工资。","新店铺位定金已经付出，推迟开店会失去这笔钱。"],
        ["就业中心能为六人提供带薪培训，但课程六周以后才开始。","附近另两家工厂也在减员，这个季度本区同类职位只剩七个。"]
      ],after:'第一批被列入裁员名单的人里有你。你愿意按这套规则执行吗？'},
    {name:'半座剧场',question:'已经亏损的项目还要继续吗？',
      situation:'剧场改造已花掉原预算的八成。建筑师上周重新估算，即使全部交付，这份合同也会亏钱。',
      options:["做完整座剧场","先开放小厅","立即终止"],
      clues:[
        ["你刚花六周熟悉旧剧场的布线，项目终止后下一份短工还要等一个月。","连续赶工已经取消两个休息日，大家希望把最后一次设备调试放在白天。"],
        ["大剧场要等一批定制座椅，小厅的座椅和设备都已到货。","两厅共用一套消防设备。按项目约定，无论开哪一厅都必须完成同样的验收。"],
        ["从今天起做完可再收 90 万，尚需支出 75 万。之前已经支付的费用无法退回。","单独交付小厅要花 56 万，客户只愿先付 50 万。终止另付 18 万解约费。"],
        ["相同班组立即转去另一处场馆，扣除成本后预计能赚 38 万。","第二份合同还没签订，对方在向三家公司询价。"],
        ["社区乐团把下季度的排练安排在这里。停工要另外租场，费用由公共预算支付。","全面交付后，剧场每年还需筹集维护费。小厅已经找到愿意长期承租的团体。"]
      ],after:'你愿意把自己的休息日算进挽回损失的成本吗？'},
    {name:'一半的工位',question:'自动化能替代一半员工，要引入吗？',
      situation:'一个仓库有 40 个分拣岗位。供应商说换上新设备，20 个人就可以处理同样多的包裹。',
      options:["整仓投入","一条线先试三个月","维持人工分拣"],
      clues:[
        ["你每天要搬上百个箱子。自动传送带可以省去其中大部分搬运。","公司愿意培训八名员工转做维护，其他人的去留没有承诺。"],
        ["样机处理标准纸箱时速度达到承诺值，遇到软袋常要停机。","过去三个月，退件和异形包裹占四分之一。供应商的演示没有包含这两类。"],
        ["扣除维护费后，按预估业务量要三年回本。租约还剩两年。","业主已提出续约五年的条件。租金上涨，拆机搬运的成本也可能省下来。"],
        ["可以把购机款投入客户自助退货系统，减少分拣量，但投资回收期更长。","竞品承诺当日出库。两个主要客户续约时将把出库时间纳入考核。"],
        ["本地培训计划能承担部分学费，条件是企业承诺保留受训者至少一年。","附近其他自动仓的维护岗位多在夜间，目前夜间公交每小时只有一班。"]
      ],after:'机器接管后，你的工位恰好消失。谁应为过渡期负责？'},
    {name:'下一把钥匙',question:'家族企业交给子女，还是职业经理人？',
      situation:'一家做了三十年的家具厂要换负责人。创办人的女儿和一位外聘经理都愿意接任。',
      options:["交给家人","聘职业经理人","公开试任后再选"],
      clues:[
        ["你见过创办人的女儿每周来车间学工艺，她知道哪几位师傅即将退休。","外聘经理提出用公开的技能考核决定晋升。你曾两次因没有熟人推荐而错过面试。"],
        ["女儿领导过一次线上销售试验，退货率下降，但没有管理过整间工厂。","经理带过同等规模的班组。前东家的交接记录显示，两位主管在他上任半年内离职。"],
        ["大客户只认识创办人。创办人愿意陪同任何接任者拜访客户半年。","股东意见分裂。试任六个月期间谁有最终签字权，还没有人作出决定。"],
        ["经理要求奖金与当年利润挂钩，女儿愿意把部分报酬与三年后的客户留存挂钩。","女儿同时是股东，未来可能得到分红。单看工资无法比较两人的激励。"],
        ["这家厂提供全镇一半的木工学徒岗位。两人都承诺第一年照常招生。","职业学校希望签三年协议，并愿意为企业安排一位独立的技能评审员。"]
      ],after:'如果你永远不会成为股东，你愿意接受这套挑选负责人的办法吗？'},
    {name:'多余的冷库',question:'拥有更多资源的人，应该承担更多责任吗？',
      situation:'一场停电让邻近几家小店的货品面临报废。只有一家大型食品仓配有备用电源，还有部分冷库空着。',
      options:["免费开放","按成本收费并限额","只留给签约客户"],
      clues:[
        ["你是今晚当班的库管。额外收货需要两人多留四小时，尚未安排补休。","隔壁小店正是你平时买菜的地方，店主把本周的进货款都投在这一批货里。"],
        ["空位只有 30 板，申请临时存放的货物共有 51 板。","可先按易损程度排队。逐批核对标签要一小时，有些货还在没有冷藏的车上。"],
        ["备用电源在满负荷下能运转十小时。维修人员估计六至十二小时恢复供电。","已签约客户为保证仓位按月付费，临时占用预留位需要得到他们同意。"],
        ["过去两年，社区给仓库提供了一部分备用电源的建设资金。","为全街建立长期共享储备，每家每月分摊的费用比这次临时调车低，但要连续缴纳。"],
        ["临时救助基金能承担额外工时的费用。店主损失由谁承担尚无安排。","请求帮助的店里有两家为社区食堂供货，另有三家没有稳定的替代供应商。"]
      ],after:'如果由你留下加班，你愿意让谁来决定帮助的边界？'}
  ];
  const hashQuery=()=>new URLSearchParams(location.hash.split('?')[1]||'');
  function ladder(){
    const params=hashQuery();
    let blind=params.get('mode')!=='free';
    let scenario=/^[1-8]$/.test(params.get('case'))?Number(params.get('case'))-1:0;
    let role=0,answers=[],trace=[],drafts={},stage=blind?'base':'free',verdict='',consent='';
    function reset(i,mode=blind){
      scenario=i;blind=mode;role=0;answers=[];trace=[];drafts={};
      stage=blind?'base':'free';verdict='';consent='';
      try{history.replaceState(null,'','#invisible-ladder?case='+(scenario+1)+(blind?'':'&mode=free'))}catch{}
      update();
    }
    function update(focus=false){
      const s=stories[scenario],{shifts,stable}=Tiny.reflections(answers);
      const changes=Tiny.evidence(trace);
      const count=answers.length;
      const available=roles.map((_,i)=>i).filter(i=>!answers.some(a=>a.role===i));
      const tools=`<div class="lab-tools">
        <label>虚构情境　<select id="case" aria-label="更换情境并重置选择">${stories.map((v,i)=>`<option value="${i}" ${scenario===i?'selected':''}>${pad(i+1)}　${v.name}</option>`).join('')}</select></label>
        <div class="choices"><button id="blind" aria-pressed="${blind}">逐条盲测</button>
        <button id="free" aria-pressed="${!blind}">自由探索</button>${count&&!blind?action('back','退回上一步','bare'):''}${action('again','重来','bare')}</div></div>`;
      const options=`<p class="problem" id="need" role="status"></p><div class="choices decide">${s.options.map((v,j)=>`<button data-answer="${j}">${v}</button>`).join('')}</div>`;
      const rail=`<div class="role-rail">${roles.map((v,i)=>`<button data-role="${i}" ${(blind?stage!=='offer':i===role)||!available.includes(i)?'disabled':''} aria-pressed="${stage!=='offer'&&i===role}">${!available.includes(i)?'✓ ':''}${v}</button>`).join('')}</div>`;
      const principles=`<fieldset><legend>你最想守住什么？<small>至少一项</small></legend>
          <div class="tags">${values.map(v=>`<label><input type="checkbox" name="value" value="${v}"><span>${v}</span></label>`).join('')}</div></fieldset>`;
      const explain='<label class="field">补上一句理由（可留空）<input type="text" id="reason" maxlength="240" autocomplete="off"></label>';
      let step='';
      if(stage==='base'){
        step=`<div class="meta">00　/　先凭直觉</div><h3>还没听见任何一方的说法，你会怎么选？</h3>
          <p>接下来从一线员工开始。每读一条信息就做一次决定，下一条在提交后才出现。本轮不能回退，身份间可以自己选顺序。</p>${options}`;
      }else if(stage==='offer'){
        step=`<div class="meta">下一轮　/　${pad(count+1)}</div><h3>接下来听谁的？</h3><p>选定后，先读完这个身份的两条线索并分别判断，再换人。</p>${rail}`;
      }else if(stage==='free'){
        step=`${rail}<div class="lab-kicker">${pad(count+1)} / 05　${roles[role]}</div>
          <fieldset><legend>哪些依据影响了判断？</legend>
            ${[...s.clues[role],count?'此前的理由已经足够':'这两条信息都不左右我的判断'].map((v,j)=>`<label class="fact"><input type="checkbox" name="clue" value="${j}"><span>${v}</span></label>`).join('')}
          </fieldset>${principles}${explain}${options}`;
      }else if(stage==='first'||stage==='second'){
        const j=stage==='first'?0:1;
        step=`${rail}<div class="lab-kicker">${roles[role]}　/　线索 ${trace.length} · 10</div>
          ${j?`<p class="hint">上一条　${s.clues[role][0]}</p>`:''}
          <p class="reveal">${s.clues[role][j]}</p><p>上一步选了「${s.options[trace.at(-1).choice]}」。现在呢？</p>
          ${j?principles:''}${explain}${options}`;
      }else{
        const last=s.options[answers.at(-1).choice];
        const walk=changes.map(v=>`<article class="turn"><b>${roles[v.role]}　·　第 ${v.part+1} 条</b><p>${v.fact}</p>
          <p>${s.options[v.from]} → ${s.options[v.choice]}</p>${v.why?`<p>${escape(v.why)}</p>`:''}</article>`).join('');
        step=`<div class="review"><div class="lab-kicker">复盘　/　05</div><h2>五次身份判断，改变了 ${shifts.length} 次</h2>
          ${blind?`<h3>读到哪条信息时，你改了主意？</h3><p>从最初的直觉起，十条线索里，共有 ${changes.length} 条之后你的选择发生变化。这里记录先后，原因由你判断。</p>${walk}`:
          `<p>自由探索允许预读。这里只对照每次提交时所选的依据。</p>
          ${shifts.map(i=>`<p><b>${roles[answers[i-1].role]} → ${roles[answers[i].role]}</b>　${s.options[answers[i-1].choice]} → ${s.options[answers[i].choice]}</p><p>${escape(answers[i].facts.join(' '))} ${escape(answers[i].why)}</p>`).join('')}`}
          <h3>每个身份都保留的价值</h3><p>${stable.join('　·　')||'没有哪一项在五轮里都被选中。'}</p>
          <h3>回到一线员工的位置</h3>
          <p>你第一次站在这里选了「${s.options[answers[0].choice]}」，最后决定「${last}」。知道其余人的处境后，你还认同第一次的选择吗？</p>
          <div class="choices">${['仍然认同','会改变决定','还不确定'].map(v=>`<button data-verdict>${v}</button>`).join('')}</div>
          <h3>如果要亲自承担「${last}」的后果呢？</h3><p>${s.after}</p>
          <div class="choices">${['我愿意','我不愿意','需要附加条件'].map(v=>`<button data-consent>${v}</button>`).join('')}</div>
          <label class="field">你愿意承担什么，又想修改哪一项条件？<textarea class="response" maxlength="500" id="closing-why"></textarea></label>
          <p id="closing" role="status"></p><div class="choices">${action('review-letter','把这次判断写给未来','mint')}${action('next','另一个故事 →','bare')}</div><p class="hint">只生成可编辑的草稿，离开本题会清空作答。封存后才写入本机信箱。</p></div>`;
      }
      const ledger=answers.map((a,i)=>`<article class="decision">
        <div class="meta">${pad(i+1)}　${roles[a.role]}${shifts.includes(i)?'　·　改变选择':''}</div>
        <h3>${s.options[a.choice]}</h3>${blind?`<details><summary>两次判断</summary>${trace.filter(t=>t.role===a.role).map(t=>`<p>${t.fact} → ${s.options[t.choice]} ${escape(t.why)}</p>`).join('')}</details>`:
         `<p>${escape(a.facts.join(' '))} ${escape(a.why)}</p>`}<p class="hint">${a.values.join('　·　')}</p></article>`).join('');
      const provisional=blind&&trace.length?`<div class="first-step">起初，${s.options[trace[0].choice]}。
        ${stage==='second'?`<br>${roles[role]}第一条之后，${s.options[trace.at(-1).choice]}。`:''}</div>`:'';
      $('#lab').innerHTML=tools+`<div class="lab-pair decision-layout"><section class="panel"><h2>${s.question}</h2><p>${s.situation}</p>
        <div class="step" tabindex="-1">${step}</div></section>
        <aside class="panel tint"><h2>判断记录</h2><p class="hint">${blind?'盲测一次只揭开一条线索。每个身份的第二次决定计入五轮比较。':'自由模式可以先看不同身份，也可以退回上一步。切换身份会保留本轮未提交的理由。'}</p>
        ${provisional}${ledger||(!provisional?'<p class="first-step">从同一件事出发。<br>新的信息会改变你的答案吗？</p>':'')}
        <p class="hint">切换情境、模式或实验会清空记录。页面只保存本轮判断。</p></aside></div>`;
      $('#again').onclick=()=>reset(scenario);
      $('#case').onchange=e=>reset(+e.target.value);
      $('#blind').onclick=()=>{if(!blind)reset(scenario,true)};
      $('#free').onclick=()=>{if(blind)reset(scenario,false)};
      const collect=()=>({why:$('#reason').value.trim(),
        facts:all('[name=clue]:checked').map(x=>x.parentNode.textContent),
        indices:all('[name=clue]:checked').map(x=>x.value),values:all('[name=value]:checked').map(x=>x.value)});
      if(!blind&&count)$('#back').onclick=()=>{
        if(stage==='free')drafts[role]=collect();
        const prev=answers.pop();role=prev.role;drafts[role]=prev;verdict=consent='';stage='free';update(true);
      };
      if(count===5){
        $('#review-letter').onclick=function makeLetter(){
 const annotated=answers.map(a=>roles[a.role]+'　'+s.options[a.choice]+'（'+a.values.join('、')+'）');
 const events=blind?changes.map(v=>roles[v.role]+' · '+v.fact+' → '+s.options[v.choice]):[];
 pendingReflection=[
    `我在「隐形阶梯」试了一个虚构情境，${s.name}。`,s.question,'',
    `最初我选了「${s.options[blind?trace[0].choice:answers[0].choice]}」。`,
    ...annotated,
    `五种身份之间改判 ${shifts.length} 次。`+(blind?`十条线索中有 ${changes.length} 条让我重新选择。`:''),
    '我始终在意的事　'+(stable.join('、')||'五轮没有共同选项'),
    verdict?'原来的判断　'+verdict:'',consent?'是否承担后果　'+consent:'',
    $('#closing-why').value.trim(),'',...events,'','如果今天再做一次决定，我还会这样选吗？'
 ].join('\n');
 location.hash='future-self';
};
        $('#next').onclick=()=>reset((scenario+1)%stories.length);
        const conclude=()=>{
          $('#closing').textContent=verdict&&consent?`对于起点，我${verdict}。对于最后决定的后果，${consent}。`:'';
        };
        for(const type of ['verdict','consent']){
          const list=all('[data-'+type+']');
          list.forEach(b=>b.onclick=()=>{
            if(type==='verdict')verdict=b.textContent;else consent=b.textContent;
            list.forEach(x=>x.setAttribute('aria-pressed',x===b));conclude();
          });
        }
      }else{
        all('[data-role]').forEach(b=>b.onclick=()=>{
          const i=+b.dataset.role;
          if(!available.includes(i)||blind&&stage!=='offer')return;
          if(!blind)drafts[role]=collect();
          role=i;stage=blind?'first':'free';update(true);
        });
        if(!blind&&drafts[role]){
          const d=drafts[role];$('#reason').value=d.why;
          all('[name=clue]').forEach(x=>x.checked=d.indices.includes(x.value));
          all('[name=value]').forEach(x=>x.checked=d.values.includes(x.value));
        }
        all('[name=clue]').forEach(b=>b.onchange=()=>{
          if(b.checked)all('[name=clue]').forEach(x=>{if((x.value==='2')!==(b.value==='2'))x.checked=false});
        });
        all('[data-answer]').forEach(b=>b.onclick=()=>{
          const choice=+b.dataset.answer;
          if(stage==='base'){trace.push({role:-1,choice});stage='first';update(true);return}
          if(stage==='offer'||stage==='review')return;
          const v=collect();
          if(stage!=='first'&&(!v.values.length||!blind&&!v.facts.length)){
            $('#need').textContent=blind?'请选择至少一项想守住的价值。':'先勾选至少一项依据和一项价值，再做决定。';return;
          }
          if(blind){
            const part=stage==='first'?0:1;
            trace.push({choice,role,part,fact:s.clues[role][part],why:v.why});
            if(!part){stage='second';update(true);return}
          }
          answers.push({choice,role,...v});role=available.find(i=>i!==role);
          stage=answers.length===5?'review':blind?'offer':'free';update(true);
        });
      }
      if(focus){
        const el=$('.step');el.focus({preventScroll:true});
        if(el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'});
      }
    }
    update();
  }

  const STORE='tiny-lab.letters.v1';
  const spans=['30 天','100 天','1 年','5 年','10 年'];
  const questions=['当时担心的事情发生了吗？','当时认为重要的东西，现在还重要吗？','如果重新选择一次，你会怎么做？','你已经忘记了当时的哪些感受？'];
  const date=ms=>new Date(ms).toLocaleString('zh-CN',{hour12:false});
  const forecastLabels={income:'税后年收入',outlay:'全年生活费',commitment:'工作与通勤 · 时',family:'陪伴 · 时',
    free:'自由 · 时',study:'学习 · 时',growth:'成长 · 分',assets:'年末净资产'};
  const pickName=(s,i)=>i===2?'尚未决定':`${i?'B':'A'}　${escape(s.names[i])}`;
  function decisionMarkup(s,show=true){
    const a=Tiny.expected(s,0),b=Tiny.expected(s,1);
    const row=(key,x,y)=>`<div class="plan-line"><span>${key}</span><b>${fmt(x,2)}</b><b>${fmt(y,2)}</b></div>`;
    const base=s.plans.map((p,i)=>Tiny.project(p,s.initial,s.rate,s.assumptions[i]));
    const pref=Tiny.preference(...base.map(r=>r.base),s.weights);
    const compact=s.plans.map((p,i)=>{
      const v=s.assumptions[i];return `<h3>${pickName(s,i)}</h3>
        <p>本币月薪 ${fmt(p.income,2)}，开支 ${fmt(p.cost,2)}，其中房租 ${fmt(v.rent,2)}。换算系数 ${p.fx}。每年工作 ${p.days} 天，每天工作 ${p.work} 小时、通勤 ${p.travel} 小时、睡眠 ${p.sleep} 小时。每周陪伴 ${p.family} 小时、自由 ${p.hours} 小时。每年学习 ${p.study} 小时。学习机会 ${p.learning} 分，职业成长 ${p.growth} 分。</p>
        ${v.years.map((r,j)=>`<p>第 ${j+1} 年　调薪 ${r.raise}%，晋升 ${r.promotion}%，其他成本 ${r.living}%，房租 ${r.rentChange}%，无薪 ${r.gap} 个月。</p>`).join('')}`;
    }).join('');
    return `<section class="life-note"><div class="meta">02　/　人生交换</div><h3>我的判断　${pickName(s,s.pick)}</h3>
      <p>当时的偏好${balanceName(pref.score)==='相当'?'相当':'分数'+balanceName(pref.score)}。B − A 为 ${fmt(pref.score,2)} 分。</p>
      ${s.why?`<p class="letter">我的理由　${escape(s.why)}</p>`:''}${s.worry?`<p class="letter">我的担忧　${escape(s.worry)}</p>`:''}
      <details ${show?'open':''}><summary>当时预计的第一年</summary><div class="plan-line"><span>指标</span><strong>${pickName(s,0)}</strong><strong>${pickName(s,1)}</strong></div>
      ${Tiny.actualFields.map(k=>row(forecastLabels[k],a[k],b[k])).join('')}${row('第五年末',base[0].assets[5],base[1].assets[5])}
      <p class="hint">第一年如有空窗，工作与通勤按有薪月数折算。其余时间按原计划。</p></details>
      <details><summary>查看原始假设和权重</summary><p>${s.weights.map((w,j)=>Tiny.planLabels[j]+' '+w+'%').join('，')}。</p>
      <p>期初净资产 ${fmt(s.initial,2)}，年变动 ${s.rate}%。探亲对照假设每年一次、每次 ${s.homeDays} 天。</p>${compact}</details></section>`;
  }
  function actualForm(s,i){
    const prior=s.pick===1?1:0;
    return `<details class="actual"><summary>把第一年的实际情况填回来</summary>
      <p class="hint">选当时要对照的方案，用同一种比较货币。只填有把握的数字，留空不算作零。下方保存后会记录差值。</p>
      <label class="field">参照方案<select class="actual-pick" id="actual-pick-${i}">${[0,1].map(k=>`<option value="${k}" ${prior===k?'selected':''}>${pickName(s,k)}</option>`).join('')}</select></label>
      <div class="fields">${Tiny.actualFields.map(k=>`<label class="field">${forecastLabels[k]}<input type="number" step="any" inputmode="decimal" id="actual-${i}-${k}" autocomplete="off"></label>`).join('')}</div>
      <div id="live-delta-${i}" aria-live="polite"></div></details>`;
  }
  function actualInputs(i){
    return {pick:+$('#actual-pick-'+i).value,values:Object.fromEntries(Tiny.actualFields.map(k=>[k,$('#actual-'+i+'-'+k).value]))};
  }
  function readActual(i){
    const {pick,values}=actualInputs(i);
    const data=Object.fromEntries(Object.entries(values).filter(([,v])=>v!=='').map(([k,v])=>[k,Number(v)]));
    return Object.keys(data).length?Tiny.cleanActual({pick,values:data}):undefined;
  }
  function difference(s,a){
    if(!a)return '';
    const ex=Tiny.expected(s,a.pick);
    const metrics={...forecastLabels};
    const observed={...a.values};
    if('income' in observed&&'outlay' in observed){
      metrics.surplus='全年结余';observed.surplus=observed.income-observed.outlay;ex.surplus=ex.income-ex.outlay;
    }
    return `<div class="actual-report"><h3>对照　${pickName(s,a.pick)}</h3>
      <div class="plan-line"><span></span><b>原来预计</b><b>实际 · 差值</b></div>${Object.keys(observed).map(k=>{
        const delta=observed[k]-ex[k];
        return `<div class="plan-line"><span>${metrics[k]}</span><b>${fmt(ex[k],2)}</b><b>${fmt(observed[k],2)}<small>${sign(delta)}${fmt(delta,2)}</small></b></div>`;
      }).join('')}</div>`;
  }
  function downloadText(data,name,type){
    const file=URL.createObjectURL(new Blob([data],{type}));
    const a=document.createElement('a');a.href=file;a.download=name;a.click();
    setTimeout(()=>URL.revokeObjectURL(file),30000);
  }
  function letters(){
    const error='本机信箱不可用或记录损坏。请检查浏览器的本地存储权限和剩余空间。';
    let previous=[],timelineOpen=false,draft=pendingDecision;
    pendingDecision=null;
    $('#lab').innerHTML=`<div class="lab-pair letter-layout">${panel('今天，想留下什么？',`
        <div id="attached" hidden></div><textarea id="letter"  maxlength="3000" autocomplete="off" spellcheck="false" aria-label="你的信" aria-describedby="privacy" placeholder="今天，我做了一个决定……"></textarea>
        <div class="choices"><select aria-label="多久以后打开" id="span">${Tiny.horizons.map((s,i)=>`<option value="${s}">${spans[i]}后</option>`).join('')}</select>${action('seal','封存这封信','mint')}</div>
        <p class="hint" id="due"></p><details><summary>读原版实验里的 2031 年回信</summary><p>“我不太记得你今天完成了多少，但我记得你开始把想法留下来了。”</p></details>`)}
      ${panel('本机信箱',`        <p class="hint" id="privacy">已封存的信、方案和回望以明文留在此浏览器。${location.hostname==='mingtat.github.io'?'mingtat.github.io 下其他项目的脚本也可读取信箱。':'同源网页的脚本也可读取信箱。'}日期只控制页面展示。请勿写入敏感信息。换设备、清除数据或退出隐私窗口都可能丢信。</p>
        <div class="choices">${action('export','备份与恢复')}${action('calendar','导出日历提醒')}</div>
        <p class="hint">日历文件仅含到期时间和通用提醒。下载后导入自己的日历，提醒由日历设置决定。本站不发送邮件。</p>
        <div id="vault" hidden>
          <p class="hint">口令只用于加密或恢复文件，不会保存。请单独记好，遗失无法找回。加密仅保护下载的备份。</p>
          <label class="field">备份口令<input type="password" id="pass" minlength="10" maxlength="256" autocomplete="new-password" placeholder="至少 10 个字符"></label>
          <label class="field">新建加密文件时，再输入一次<input type="password" id="pass2" maxlength="256" autocomplete="new-password"></label>
          <div class="choices">${action('protect','下载加密备份','mint')}${action('clear-export','导出明文 JSON','bare')}</div>
          <p class="hint" id="secure-tip"></p>
          <h3>先试读，再决定是否恢复</h3>
          <p class="hint">选备份文件。加密文件请填写上方第一格口令。试读只核对格式和数量，不会写入信箱。</p>
          <label class="field">本机文件<input type="file" id="file" accept=".json,application/json"></label>
          <div class="choices">${action('verify-import','试读备份')}${action('import','确认合并','mint')}${action('forget','取消')}</div>
          <p id="import-plan" class="hint" role="status"></p>
        </div>
        <p id="status" role="status"></p><div id="inbox"></div>`,'tint')}</div>
        <section class="panel"><div class="lab-tools"><h2>沿着时间读自己</h2>${action('time-notes','生成我的时间轴','bare')}</div><div id="memory"></div></section>`;
    const status=s=>$('#status').textContent=s;
    if(pendingReflection){
      $('#letter').value=pendingReflection;
      pendingReflection='';
      $('#span').value='1y';
      status('这是一份可编辑的复盘草稿，还没有写入信箱。');
    }
    if(draft){
      $('#attached').hidden=false;
      $('#attached').innerHTML=decisionMarkup(draft,false)+action('detach','移除这份快照','bare');
      $('#detach').onclick=()=>{draft=null;$('#attached').hidden=true;$('#attached').innerHTML='';$('#span').disabled=false;updateDate()};
      $('#span').value='1y';$('#span').disabled=true;
      $('#letter').value='一年以后，我想看看今天的判断经不经得起时间。';
      status('这是草稿。封存后，信和判断都以明文放在此浏览器。');
    }
    const read=()=>Tiny.merge([],Tiny.decode(localStorage.getItem(STORE)??Tiny.encode([])));
    function save(notes){
      const text=Tiny.encode(notes);
      if(new Blob([text]).size>4500000)throw Error('信箱已满，请先备份。');
      localStorage.setItem(STORE,text);
      refreshLetters();
    }
    const failure=e=>status(/120|已满|还没有到期|请至少/.test(e.message)?e.message:error);
    function recollections(r,snapshot){
      return r.answers.map((ans,i)=>ans?`<p><b>${questions[i]}</b></p><p class="letter">${escape(ans)}</p>`:'').join('')+difference(snapshot,r.actual);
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
          <div><b>${heading}　·　${date(note.created)} 的信</b>
           ${e.kind==='written'&&note.due>now?'（封存中）':''}
           ${e.kind==='opened'?`<details><summary>读原信</summary><p class="letter">${escape(note.body)}</p>${note.snapshot?decisionMarkup(note.snapshot,false):''}</details>`:''}
           ${e.kind==='review'?recollections(e.review,note.snapshot):''}
          </div></article>`;
      }).join('')||'<p class="hint">从第一封信开始。</p>';
    }
    function updateDate(){
      $('#due').textContent='现在封存，预计 '+date(Tiny.dueAt(Date.now(),$('#span').value))+' 可以打开。';
    }
    $('#time-notes').onclick=()=>{timelineOpen=!timelineOpen;refreshLetters()};
    function clearInbox(){
      previous=[];$('#inbox').innerHTML='';$('#memory').innerHTML='';
      for(const id of ['export','time-notes','calendar','protect','clear-export','import'])$('#'+id).disabled=true;
      status(error);
    }
    refreshLetters=()=>{
      const now=Date.now();updateDate();clearTimeout(letterTimer);
      try{
        const notes=read(),drafts=new Map();
        previous.forEach((n,i)=>{
          const el=$('#open-note'+i);
          if(el)drafts.set(Tiny.noteKey(n),{open:el.open,actual:n.snapshot?actualInputs(i):null,
            cardOpen:el.querySelector?.('.actual')?.open,text:questions.map((_,j)=>$('#response'+i+'-'+j)?.value||'')});
        });
        previous=notes;
        if($('#status').textContent===error)status('');
        $('#export').disabled=false;$('#time-notes').disabled=!notes.length;
        $('#protect').disabled=!notes.length||!Tiny.supportsLock();
        $('#clear-export').disabled=!notes.length;$('#calendar').disabled=!notes.some(n=>n.due>now);
        const pending=notes.find(n=>n.due>now);
        if(pending)letterTimer=setTimeout(refreshLetters,Math.min(pending.due-now+100,2147483647));
        $('#inbox').innerHTML=notes.map((n,i)=>{
          const draft=drafts.get(Tiny.noteKey(n));
          const review=n.reviews.filter(r=>r.at<=now);
          const body=n.due<=now?`<details id="open-note${i}" ${draft?.open?'open':''}>
            <summary>打开 ${date(n.due)} 到期的信</summary>
            <p class="letter original-letter">${escape(n.body)}</p>
            ${n.snapshot?decisionMarkup(n.snapshot):''}
            ${review.map((r,k)=>`<details><summary>第 ${k+1} 次回望　${date(r.at)}</summary>${recollections(r,n.snapshot)}</details>`).join('')}
            <h3>现在的你，会怎么回答？</h3>
            ${questions.map((q,j)=>`<label class="field">${q}<textarea class="response" id="response${i}-${j}" maxlength="750" autocomplete="off" spellcheck="false">${escape(draft?.text[j]||'')}</textarea></label>`).join('')}
            ${n.snapshot?actualForm(n.snapshot,i):''}
            <button class="mint" data-reflect="${i}">保存这次回望</button>
            <p id="msg${i}" role="status"></p>
          </details>`:`<p>${date(n.due)} 开启</p>`;
          return `<div class="entry"><div class="lab-tools"><div class="meta">${date(n.created)} 写下</div>
           <button class="bare" data-remove="${i}">删除</button></div>${body}</div>`;
        }).join('')||'<p class="hint">还没有来信。</p>';
        notes.forEach((n,i)=>{
          if(!n.snapshot||n.due>now)return;
          const el=$('#open-note'+i+' .actual');
          const draft=drafts.get(Tiny.noteKey(n));
          if(draft?.actual){
            el.open=draft.cardOpen;
            $('#actual-pick-'+i).value=draft.actual.pick;
            for(const [k,v] of Object.entries(draft.actual.values))$('#actual-'+i+'-'+k).value=v;
          }
          const recalc=()=>{
            try{$('#live-delta-'+i).innerHTML=difference(n.snapshot,readActual(i))}
            catch(e){$('#live-delta-'+i).textContent=e.message}
          };
          el.oninput=recalc;recalc();
        });
        all('[data-reflect]').forEach(b=>b.onclick=()=>{
          const i=+b.dataset.reflect;
          try{
            const fresh=read(),id=Tiny.noteKey(notes[i]),at=fresh.findIndex(n=>Tiny.noteKey(n)===id);
            if(at<0){refreshLetters();status('这封信已被移除。');return}
            const fields=questions.map((_,k)=>$('#response'+i+'-'+k));
            const actual=fresh[at].snapshot?readActual(i):undefined;
            fresh[at]=Tiny.addReview(fresh[at],fields.map(f=>f.value),Date.now(),actual);
            save(fresh);
            const idx=previous.findIndex(n=>Tiny.noteKey(n)===id);
            if(idx>=0&&$('#msg'+idx)){
              questions.forEach((_,k)=>$('#response'+idx+'-'+k).value='');
              if(actual){
                Tiny.actualFields.forEach(k=>$('#actual-'+idx+'-'+k).value='');
                $('#live-delta-'+idx).innerHTML='';
              }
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
        const n=Tiny.makeNote($('#letter').value,draft?'1y':$('#span').value,Date.now(),draft??undefined);
        save(Tiny.merge(read(),[n]));$('#letter').value='';
        draft=null;$('#attached').innerHTML='';$('#attached').hidden=true;$('#span').disabled=false;
        status('已在本机封存。建议导出加密备份，再把开信日期加入日历。');
      }catch(e){failure(e)}
    };
    let verified=null,generation=0;
    const live=()=>$('#inbox')?.isConnected&&$('#vault')===vault;
    const vault=$('#vault');
    const clearPass=()=>{$('#pass').value='';$('#pass2').value=''};
    function forget(){
      generation++;verified=null;$('#import').disabled=true;$('#file').value='';
      $('#verify-import').disabled=true;$('#import-plan').textContent='';clearPass();
    }
    function switchVault(){
      vault.hidden=!vault.hidden;
      $('#export').setAttribute('aria-expanded',!vault.hidden);
      if(vault.hidden)forget();
    }
    $('#export').onclick=switchVault;
    $('#forget').onclick=switchVault;
    $('#protect').disabled=!Tiny.supportsLock();
    $('#secure-tip').textContent=Tiny.supportsLock()?'可先下载一份，再在下方试读。':'这里暂时无法使用加密，请通过 HTTPS 打开。';
    $('#calendar').onclick=()=>{
      try{
        downloadText(Tiny.calendar(read(),Date.now()),'tiny-lab.ics','text/calendar;charset=utf-8');
        status('已生成提醒。请在日历中导入。');
      }catch(e){status(e.message==='没有尚未到期的信。'?e.message:error)}
    };
    $('#clear-export').onclick=()=>{
      if(!confirm('明文文件包含所有信件、判断、假设和回望。任何拿到文件的人都能阅读。仍要下载吗？'))return;
      try{
        downloadText(Tiny.encode(read()),'tiny-lab-letters.json','application/json');
        status('请妥善保管明文文件。');
      }catch(e){failure(e)}
    };
    $('#protect').onclick=async()=>{
      const pass=$('#pass').value;
      if(pass!==$('#pass2').value||pass.trim().length<10){status('两次口令需要一致，且至少为 10 个字符。');return}
      const token=++generation;verified=null;
      $('#import').disabled=true;$('#protect').disabled=true;
      status('正在生成加密文件…');
      try{
        const source=read();
        const result=await Tiny.protect(source,pass);
        const reopened=await Tiny.restore(result,pass);
        if(!live()||token!==generation)return;
        if(Tiny.encode(source)!==Tiny.encode(reopened))throw Error('Restore check failed');
        downloadText(result,'tiny-lab-locked.json','application/json');
        status('已加密并通过恢复校验，请保存文件并单独保管口令。');
      }catch(e){
        if(live()&&token===generation)status('没有生成文件。请检查本机信箱与浏览器加密支持。');
      }finally{if(live()){if(token===generation)clearPass();$('#protect').disabled=!Tiny.supportsLock()||!previous.length}}
    };
    $('#file').onchange=()=>{
      generation++;verified=null;$('#import').disabled=true;
      $('#verify-import').disabled=!$('#file').files[0];
      $('#import-plan').textContent='';
    };
    $('#verify-import').onclick=async()=>{
      const file=$('#file').files[0];if(!file)return;
      const pass=$('#pass').value,token=++generation;
      verified=null;$('#import').disabled=true;
      $('#import-plan').textContent='正在核对…';
      try{
        if(file.size>6200000)throw Error('过大');
        const decoded=await Tiny.restore(await file.text(),pass);
        if(token!==generation||!live())return;
        const current=read(),merged=Tiny.merge(current,decoded);
        if(new Blob([Tiny.encode(merged)]).size>4500000)throw Error('过大');
        const count=notes=>notes.reduce((n,x)=>n+x.reviews.length,0);
        const added=merged.length-current.length,reviews=count(merged)-count(current);
        $('#import-plan').textContent=`校验通过。文件有 ${decoded.length} 封信、${count(decoded)} 次回望。可新增 ${added} 封信、${reviews} 次回望。${added||reviews?'尚未写入，确认后将以明文保存在此浏览器。':'信箱无新内容，无需合并。'}`;
        if(added||reviews){verified=decoded;$('#import').disabled=false}
      }catch{
        if(live()&&token===generation)$('#import-plan').textContent='试读失败，信箱未变。请检查口令、版本、文件完整性和容量。';
      }finally{if(live()&&token===generation)clearPass()}
    };
    $('#import').onclick=()=>{
      if(!verified)return;
      try{
        const current=read(),merged=Tiny.merge(current,verified);
        save(merged);forget();status('已合并备份，原有信件和回望均保留。');
      }catch(e){failure(e)}
    };
    forget();
    refreshLetters();
  }


  function historyPrice(){
    const goods={eggs:'鸡蛋 12 枚',milk:'牛奶半美制加仑',bread:'白面包 1 磅',flour:'面粉 5 磅',bike:'自行车 1 辆',fare:'纽约地铁单程票',house:'美国新建住宅第三季度成交价中位数',book:'平装书',mail:'美国国内信件首盎司'};
    const q=hashQuery(),data=window.YEARBOOK;
    const parsed=(k,min=0)=>{
      const s=q.get(k);
      return /^\d{1,10}(?:\.\d{1,16})?$/.test(s)&&+s>=min&&+s<=1e9?+s:null;
    };
    const y=q.get('year'),year=/^(?:189[5-9]|19\d\d|20[01]\d|202[0-6])$/.test(y)?+y:null;
    const good=Object.hasOwn(goods,q.get('good'))?q.get('good'):'';
    const cost=parsed('cost'),hour=parsed('hour',.000001),linked=!!year&&cost!=null;
    const options=selected=>seq(132,i=>`<option ${1895+i===selected?'selected':''}>${1895+i}</option>`);
    const records=linked&&good?window.RECEIPTS?.goods?.[good]||{}:{};
    const observed=records[year]?.cost===cost&&records[year]?.hour===hour;
    const otherYears=Object.keys(records).map(Number).filter(n=>n!==year);
    const target=otherYears.length?(year>otherYears.at(-1)?otherYears[0]:otherYears.at(-1)):year===2026?1995:2026;
    const link=y=>`<a href="#history-window?year=${y}${records[y]?'&amp;goods='+good:''}">查阅 ${y} 年${records[y]?'原始价签与来源':'资料'} ↗</a>`;
    const refs=['cpi','wage'].map(k=>data?.refs?.[k]).filter(r=>r&&/^https:\/\//.test(r[1]))
      .map(([title,url])=>`<a href="${escape(url)}" rel="noreferrer" target="_blank">${escape(title)} ↗</a>`).join('　');
    const intro=linked?`<p class="transfer">${year} 年　/　${good?goods[good]:'美元价格'}　$${fmt(cost,6)}${hour==null?'':'，时薪 $'+fmt(hour,6)}。${observed?'与原始记录相符，按制造业毛工资折算，未扣税费和生活支出。':'由链接带入的自定义数字，未经史料核对。'}${link(year)}</p>`:q.has('cost')||q.has('year')?'<p class="problem">这组年份或价格无效，已返回虚构示例。</p>':'';
    const html=`<details class="past" ${linked?'open':''}><summary>同一份购买力，在另一个年代要工作多久？</summary>
      <p>只用美元比较。把上面填的「每次价格」视为原年的美元数，按美国消费物价指数估算同一篮商品的等值金额。${good?'另列的单项实录只取档案中的实际价格与制造业时薪，不受你修改数字的影响。':'单件商品的市价请另查该年资料。'}</p>
      <div class="lab-pair">
        <div><div class="fields"><label class="field">原年<select id="history-year">${options(year??1995)}</select></label><label class="field">比较年<select id="target-year">${options(target)}</select></label></div>
        <div class="fields">${['原年','比较年'].map((label,i)=>`<label class="field">${label}时薪 · 美元<input type="number" step="any" min=".000001" max="1000000000" id="history-pay${i}" value="${!i&&linked&&hour!=null?hour:''}" placeholder="联邦最低时薪"></label>`).join('')}</div>
        <p class="hint">两边时薪可独立改写，留空采用该年末适用的美国联邦最低时薪基准（税前）。1938 年以前无此基准。这里的时薪与上方个人收支分开记，避免将不同口径混在一起。</p>
        <p class="hint">1913 年前的物价指数来自历史估算，2026 年为估计值。${refs}</p></div>
        <div id="history-prices" role="status"></div>
      </div></details>`;
    function start(){
      if(!linked)return;
      $('#thing').value=goods[good]||'一件商品';
      $('#cost').value=cost;
      $('#method').value='direct';
      $('#hourly').value=hour??'';
    }
    function update(amount){
      const from=numYear('history-year'),to=numYear('target-year');
      function numYear(id){return +$('#'+id).value}
      const pay=(i)=>{
        const el=$('#history-pay'+i);
        return el.value===''&&!el.validity?.badInput?null:el.valueAsNumber;
      };
      try{
        const a=pay(0),b=pay(1);
        const {converted,sourceWage,targetWage}=Tiny.uptake(data,from,to,amount,b);
        if(a!=null&&(!Number.isFinite(a)||a<.000001||a>1e9))throw Error('请核对原年时薪，或留空采用最低时薪基准。');
        const show=n=>n>0&&n<.0001?'不到 0.0001':fmt(n,4);
        const bill=(y,v,w,custom)=>{
          const row=records[y];
          const evidence=row?`<div class="price-receipt"><small>单项实录 · ${goods[good]}</small><p>$${fmt(row.cost,6)}，制造业时薪 $${fmt(row.hour,6)}，约需 ${show(row.cost/row.hour)} 小时。</p></div>`:
            good?'<p class="hint">本年未收录该品类的配对价格和工资。</p>':'';
          return `<article><div class="meta">${y}　·　CPI ${fmt(data.cpi[y],3)}</div>
            <h3>$ ${show(v)}</h3><p>${w?`${custom?'输入':'最低'}时薪 $${fmt(w,6)}，需 ${show(v/w)} 小时`:'缺少时薪基准，请填入该年时薪。'}</p>${evidence}${link(y)}</article>`;
        };
        $('#history-prices').innerHTML=bill(from,amount,a??sourceWage,a!=null)+bill(to,converted,targetWage,b!=null);
      }catch(e){$('#history-prices').innerHTML=`<p class="problem">${escape(e.message)}</p>`}
    }
    return {html,intro,start,update};
  }
  function price(){
    const bridge=historyPrice();
    const full=[
      ['每月收入','pay',18000,1e9,.01],['每月税费总额','tax',1800],['固定生活支出 / 月','fixed',7500],
      ['工作小时 / 月','work',160,744,.01],['通勤往返小时 / 月','travel',20,744],['工作准备小时 / 月','prep',10,744]
    ];
    const extra=[['每次价格','cost',10000],['购买次数 / 年','count',1,10000,1,1],['一工作日按几小时','day',8,24,.01],['一周末可用几小时','weekend',16,48,.01],['每周自由小时','free',28,168,.01]];
    const fields=list=>`<div class="fields">${list.map(d=>field(...d)).join('')}</div>`;
    $('#lab').innerHTML=`<div class="lab-pair">
      ${panel('这张价签写给谁？',`${bridge.intro||'<p class="hint">预填是一台虚构的手机。全部金额都用同一种货币。</p>'}
       <label class="field">商品或服务<input type="text" id="thing" maxlength="48" value="一台手机"></label>
       ${fields(extra.slice(0,2))}
       <label class="field">可支配时薪怎么算？
        <select id="method"><option value="gross">从税前收入扣税费与固定开支</option><option value="net">从税后收入扣固定开支</option><option value="direct">直接输入每小时收入</option></select></label>
       <div id="income-fields">${fields(full)}</div>
       <div id="hourly-field" hidden>${field('时薪 · 不再扣费','hourly',50,1e9,.000001)}</div>
       <details><summary>一天、一个周末和一年的换算标准</summary>${fields(extra.slice(2))}</details>`)}
      ${panel('你要付出的时间',`<div class="price-switch">${['工作小时','工作日','周末','全年自由时间'].map((v,i)=>`<button data-unit="${i}">${v}</button>`).join('')}</div>
       <div id="price-out" role="status"></div><div id="equiv"></div>`,'tint')}</div>
      ${bridge.html}
      ${panel('同一件东西，五种时薪',`<p class="hint">点一个时薪，用它重新算。可切换回收入模式。</p><div id="benchmarks"></div>`)}
      <details><summary>怎样读这张价签？</summary><p>税前模式先减你填的税费总额，税后模式不重复扣税。再扣固定生活支出，除以每月工作、通勤和准备总时数，得到可支配时薪。直接输入时薪时，不再重复扣减。商品价格除以时薪得到等值工作时间。工作日、周末和全年自由时间比例分别用它除以对应小时数。每年按 365 ÷ 7 周。年购买次数只影响全年合计。</p>
       <p>按工作日和周末展示的是等值时间。它不表示你必然要加班，或会实际失去这些周末。税费需自行输入，页面不查税制。</p></details>`;
    bridge.start();
    let unit=0;
    const units=['小时','个工作日','个周末','%'];
    function update(){
      const method=$('#method').value,direct=method==='direct',gross=method==='gross',p={direct,gross};
      for(const [,id] of [...full,...extra,['','hourly']])p[id]=num(id);
      $('#hourly-field').hidden=!direct;$('#income-fields').hidden=direct;
      $('#tax').parentNode.hidden=!gross;
      all('[data-unit]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.unit===unit));
      const cost=p.cost;
      bridge.update(cost);
      $('#benchmarks').innerHTML=Number.isFinite(cost)&&cost>=0&&cost<=1e9?[30,50,100,250,500].map(v=>`<button data-wage="${v}"><span>时薪 ${v}</span><strong>${fmt(cost/v,2)} <small>小时</small></strong></button>`).join(''):'';
      all('[data-wage]').forEach(b=>b.onclick=()=>{$('#method').value='direct';$('#hourly').value=b.dataset.wage;update();$('#price-out').scrollIntoView({block:'center'})});
      try{
        const r=Tiny.price(p),values=[r.hours,r.days,r.weekends,r.percent],name=escape($('#thing').value.trim()||'这件东西');
        const show=n=>n>0&&n<.001?'少于 0.001':fmt(n,3);
        $('#price-out').innerHTML=`<p>每买一次「${name}」</p>
          <div class="big-num">${show(values[unit])} <small>${units[unit]}</small></div>
          <p>${direct?'输入时薪':'可支配时薪'} ${show(r.hourly)}。${direct?'采用你直接填写的时薪。':`每月可支配 ${fmt(r.net,2)}，工作、通勤和准备共 ${fmt(r.monthly,2)} 小时。`}</p>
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
