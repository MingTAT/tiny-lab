(() => {
  'use strict';
  const $=q=>document.querySelector(q);
  const escape=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const fmt=(n,d=1)=>n.toLocaleString('zh-CN',{maximumFractionDigits:d});
  const labs=[
    ['history-window','历史之窗','History Window','同一年，别处呢？','拨动年份，看看同一片星空下，远方的人正在经历什么。'],
    ['life-exchange','人生交换','Life Exchange','要拿什么，换时间？','把两种生活并排放好。拖动权重，看看哪一项最能改变你的选择。'],
    ['invisible-ladder','隐形阶梯','Invisible Ladder','换个位置，会改口吗？','在同一个故事里做五次决定。每换一次身份，才会多知道一件事。'],
    ['future-self','写给未来','Future Self','留给某一天的你。','写下今天的一件小事、一个预测，或一件你希望到时已经不再担心的事。'],
    ['price','时间价签','The Price of Everything','这需要你工作多久？','把一笔开销换算成工时，看看通勤和重复购买会怎样改变它。'],
    ['angle-machine','视角机器','Angle Machine','再想一遍。','把一个挥之不去的问题，交给五种不同的提问方式。'],
    ['random-rule','随机规则','Random Rule','今天换个玩法。','抽一条很小的规则。试一天，再看它给你带来了什么。']
  ];
  const orbit=(index)=>{
    // An armillary sphere. Each ring and star has deterministic coordinates.
    const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const stars=seq(135,i=>`<circle cx="${(i*191+113)%536}" cy="${(i*i*13+i*73+11)%266}" r="${.24+((i*53)%23)/25}" fill="#dafff2" opacity="${.22+.65*(i%11)/10}"/>`);
    const meridians=seq(7,i=>`<ellipse rx="${(i+1)*10}" ry="86"/>`);
    const latitudes=seq(9,i=>`<ellipse cy="${(i-4)*18}" rx="${Math.sqrt(86**2-((i-4)*18)**2)}" ry="${16-Math.abs(i-4)*2.1}"/>`);
    const ticks=seq(120,i=>`<path d="M0 -112v${i%10===0?10:i%5===0?6:3}" transform="rotate(${i*3})"/>`);
    const orbits=seq(5,i=>`<ellipse rx="${155+i*21}" ry="${19+9*i}" transform="rotate(${-18+i*7+index*3})" stroke="${i===1?'#ffb783':'#9be6dc'}" stroke-opacity="${i===1?.74:.24}"/>`);
    return `<svg class="orbit" viewBox="0 0 540 270" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="aura"><stop stop-color="#5ad9bc" stop-opacity=".24"/><stop offset="1" stop-color="#2dc5c0" stop-opacity="0"/></radialGradient>
        <radialGradient id="planet" cx=".21" cy=".15" r=".83"><stop stop-color="#d9e8cd"/><stop offset=".08" stop-color="#85c9ac"/><stop offset=".39" stop-color="#327d79"/><stop offset=".78" stop-color="#123342"/><stop offset="1" stop-color="#081e29"/></radialGradient>
        <radialGradient id="sun"><stop stop-color="#fff7b2"/><stop offset=".25" stop-color="#ffb278"/><stop offset="1" stop-color="#fb855b" stop-opacity="0"/></radialGradient>
        <clipPath id="disk"><circle r="86"/></clipPath>
      </defs>
      ${stars}<g transform="translate(283 134)">
        <circle r="144" fill="url(#aura)"/>
        <g stroke-width=".7" stroke="#aae0d5" stroke-opacity=".68" transform="rotate(${index*11})">${ticks}<circle r="115" stroke-dasharray="170 7 142 32"/></g>
        <circle r="86" fill="url(#planet)" stroke="#a6edd4" stroke-opacity=".66"/>
        <g clip-path="url(#disk)" transform="rotate(22)" stroke="#deffec" stroke-opacity=".36" stroke-width=".58">${meridians}${latitudes}</g>
        <g stroke-width=".85">${orbits}</g>
        <g transform="rotate(${-11+index*3})"><circle cx="176" r="16" fill="url(#sun)"/><circle cx="176" r="4.6" fill="#fff2b8"/></g>
        <g stroke="#ffb57e" stroke-width=".85" opacity=".9"><path d="M-122 0H-89M89 0H122M0 -122V-89M0 89V122"/></g>
        <circle cx="-106" cy="-45" r="3.6" fill="#fff4cf"/>
        <path d="M-167 -69l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" fill="#edfff2"/>
      </g></svg>`;
  };
  const panel=(title,body,cls='')=>`<section class="panel ${cls}"><h2>${title}</h2>${body}</section>`;
  const field=(title,id,val,max,min=0,step='any')=>`<label class="field">${title}<input type="number" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" required></label>`;
  const number=id=>$('#'+id).valueAsNumber;
  function draw(){
    clearTimeout(letterTimer);
    const found=labs.findIndex(x=>x[0]===location.hash.slice(1));
    const index=Math.max(0,found);
    const [slug,name,en,title,subtitle]=labs[index];
    document.title=name+' · Tiny Lab';
    $('nav').innerHTML=labs.map(([s,t],i)=>`<a href="#${s}" ${s===slug?'aria-current="page"':''}><small>0${i+1}</small>${t}</a>`).join('');
    $('main').innerHTML=`<section class="intro"><div><div class="eyebrow">0${index+1} &nbsp; / &nbsp; ${en}</div><h1>${title}</h1><p>${subtitle}</p></div>${orbit(index)}</section><div id="lab"></div>`;
    [historyWindow,exchange,ladder,letters,price,angle,rule][index]();
  }

  function historyWindow(){
    const data=window.HISTORY_DATA||[];
    if (!data.length) { $('#lab').textContent='未能载入时间切片，请检查资料文件。';return; }
    const years=[...new Set(data.map(d=>d.year))].sort((a,b)=>a-b);
    const themes=[...new Set(data.map(d=>d.theme))];
    let year=years.includes(1968)?1968:years[0],theme='',meanwhile=false,first=0;
    $('#lab').innerHTML=`<div class="dial">
       <div class="yearblock"><label for="year">公元</label><input type="number" min="1" max="9999" id="year" value="${year}" aria-label="输入年份"><button type="button" id="open" aria-label="打开这一年">→</button></div>
       <div id="timeline">${years.map(y=>`<button type="button" data-year="${y}">${y}</button>`).join('')}</div>
       <button id="shuffle" class="quiet">随机一年</button>
    </div>
    <div class="tools">
      <h2 id="result-title"></h2>
      <label class="hidden" for="theme">按主题跨年查看</label>
      <select id="theme"><option value="">同年对照</option>${themes.map(t=>`<option value="${escape(t)}">跨年 · ${escape(t)}</option>`).join('')}</select>
      <button id="meanwhile" class="mint">与此同时 ↗</button>
    </div><div id="pairing" hidden></div><div id="moments" aria-live="polite"></div><p class="hint">已收录 ${years.length} 个年份，${data.length} 条记录。年份代表同一公历年，各件事的具体日期不同。点击来源可读原文。</p>`;
    function update(){
      $('#year').value=year;
      $('#theme').value=theme;
      document.querySelectorAll('[data-year]').forEach(button=>button.setAttribute('aria-pressed',String(!theme&&+button.dataset.year===year)));
      const rows=Tiny.records(data,year,theme);
      $('#pairing').hidden=!meanwhile;
      if (meanwhile) {
        const focus=rows[first];
        const other=rows.filter(r=>r.region!==focus.region);
        const pivot=other[first%other.length]||rows[(first+1)%rows.length];
        const others=rows.filter(r=>r!==focus&&r!==pivot);
        rows.splice(0,rows.length,focus,pivot,...others);
        $('#pairing').innerHTML=`<div><div class="eyebrow">${year}　/　同一年里</div><h3>${escape(focus.place)} · ${escape(focus.title)}<br><em>与此同时</em>　${escape(pivot.place)} · ${escape(pivot.title)}</h3></div><button id="rotate">再换一组 ↻</button>`;
        $('#rotate').onclick=()=>{first=(first+1)%rows.length;update()};
      }
      $('#result-title').textContent=theme?`${theme} · 跨年观察`:meanwhile?'与此同时，世界各地':`${year} 年的 ${rows.length} 扇窗`;
      $('#meanwhile').textContent=meanwhile?'返回对照 ↩':'与此同时 ↗';
      $('#meanwhile').hidden=Boolean(theme)||!rows.length;
      $('#moments').className=theme||meanwhile?'story':'moments';
      $('#moments').innerHTML=rows.map(r=>`<article><div class="meta">${theme?`<button type="button" class="jump" data-jump="${r.year}">${r.year} ↗</button>`:''}${escape(r.region)}${r.place&&r.place!==r.region?' · '+escape(r.place):''}</div><div><h3>${escape(r.title)}</h3><p>${escape(r.body)}</p></div>
        <div class="cite"><button type="button" data-theme="${escape(r.theme)}">${escape(r.theme)}</button>
        <a href="${escape(r.url)}" target="_blank" rel="noopener noreferrer">${escape(r.source)} ↗</a></div></article>`).join('')||'<p>这个年份还没有记录，可以选时间轴上亮起的年份。</p>';
      if (meanwhile) {
        $('#moments').querySelectorAll('article').forEach((el,i)=>el.querySelector('.meta').prepend(i===0?'这一年 · ':i===1?'与此同时 · ':''));
      }
    }
    const open=y=>{year=y;theme='';meanwhile=false;update()};
    $('#open').onclick=()=>{const input=$('#year'); if(input.value && input.reportValidity())open(+input.value);else{input.value=year;input.focus()}};
    $('#year').onkeydown=e=>{if(e.key==='Enter')$('#open').click()};
    $('#timeline').onclick=e=>{if(e.target.dataset.year)open(+e.target.dataset.year)};
    $('#shuffle').onclick=()=>{const pool=years.filter(y=>y!==year);open(pool[Math.floor(Math.random()*pool.length)]||years[0])};
    $('#meanwhile').onclick=()=>{meanwhile=!meanwhile;first=0;update()};
    $('#theme').onchange=e=>{theme=e.target.value;meanwhile=false;update()};
    $('#moments').onclick=e=>{
      if(e.target.dataset.theme){theme=e.target.dataset.theme;meanwhile=false;update()}
      else if(e.target.dataset.jump)open(+e.target.dataset.jump);
      else return;
      $('.tools').scrollIntoView({block:'start'});
    };
    update();
  }
  function exchange(){
    const names=['月结余','每周可支配时间','学习机会','成长空间','自主程度'];
    const keys=['income','cost','hours','learning','growth','freedom'];
    const titles=['税后月收入','每月总支出','每周可支配时间（小时）','学习机会 / 10','成长空间 / 10','自主程度 / 10'];
    const initial=[[22000,12000,32,5,6,8],[30000,17500,18,8,8,4]];
    const plan=(arr,i)=>panel(i?'B　新机会':'A　留在原处',`<div class="fields">${arr.map((n,k)=>field(titles[k],keys[k]+i,n,[1e9,1e9,168,10,10,10][k])).join('')}</div><div class="net" id="net${i}"></div>`);
    const weights=names.map((n,i)=>`<label class="weight">${n}<input aria-label="${n}权重" type="range" min="0" max="10" value="${[4,4,2,2,3][i]}" id="w${i}"><span id="v${i}"></span></label>`).join('');
    $('#lab').innerHTML=`<p class="notice">预填为虚构例子。两边使用同一种货币，主观评分越高越好。</p><div class="three">${initial.map(plan).join('')}${panel('哪些更重要？',weights+'<div role="status" id="balance"></div>','tint')}</div>
      <details><summary>如何计算差距？</summary><p>正值偏向 B，负值偏向 A。月结余用两者差额除以两者绝对值之和（最小分母为 1），可支配时间差除以 168，其余评分差除以 10。各项乘以对应权重，再除以总权重并乘 100。它只反映输入的偏好，不预测生活结果。</p><div id="scores"></div></details>`;
    function update(){
      const weights=names.map((_,i)=>number('w'+i));
      weights.forEach((v,i)=>$('#v'+i).textContent=v);
      const plans=initial.map((_,i)=>Object.fromEntries(keys.map(k=>[k,number(k+i)])));
      try{
        const r=Tiny.compare(plans,weights);
        [r.a,r.b].forEach((v,i)=>$('#net'+i).textContent='月结余　'+fmt(v[0],2));
        const score=Math.round(r.score*100)/100;
        $('#balance').innerHTML=`<h3>${score===0?'两边相当':(score>0?'偏向 B':'偏向 A')+'　'+fmt(Math.abs(score),2)+' 分'}</h3>
          <p>换到 B，每月结余${delta(r.gap[0])}，每周可支配时间${delta(r.gap[1],' 小时')}。</p>`;
        $('#scores').textContent=r.contribution.map((x,i)=>names[i]+' '+(x>0?'+':'')+fmt(x,2)).join('　');
      }catch(e){
        for (const id of ['net0','net1','scores']) $('#'+id).textContent='';
        $('#balance').textContent=e.message;
      }
    }
    $('#lab').oninput=update;update();
  }
  function delta(value,unit=''){return value===0?'不变':(value<0?'减少 ':'增加 ')+fmt(Math.abs(value),2)+unit}

  const roles=['一线员工','项目经理','经营者','投资人','政策制定者'];
  const cases=[
    {title:'街角书店',question:'这间书店要不要通宵营业？',context:'一家社区书店收到 310 份联名请求，希望把打烊时间从晚上十点改到次日清晨。',choices:['维持原状','试开周末夜场','每天通宵'],
     clues:['末班车在 23:10 开走。店里六个人，只有两人愿意轮夜班。','上个月的三场夜读平均有 62 人到场，午夜过后平均还剩 9 人。','额外一夜要花 900 元。按现在的毛利率，每晚要多卖 3,000 元的书才能打平。','门店所在街区还有一家空铺可供选择。扩大白天的活动空间也需要这笔预算。','附近两所大学的自习室都在晚上十点关闭，居民同时要求深夜控制街边噪声。'],
     end:'没赶上末班车的店员和无处夜读的学生，谁的时间会变长？你愿意拿哪一个指标来决定试验是否继续？'},
    {title:'旧城巴士',question:'最后一班巴士该等多久？',context:'末班城际列车常误点。巴士按表发车时，总有旅客错过最后一次换乘。',choices:['准点发车','最多等十分钟','直到列车抵达'],
     clues:['你是司机。把车开回车厂后，还要做十五分钟收车检查。','车上的十二位乘客中，有四人还要转另一条末班线，只有七分钟余量。','每晚可以额外派一辆小巴，但这会占掉原定周末增加班次的预算。','一个月里有二十个晚上出现换乘失败。乘客流失主要发生在整月通勤票到期时。','小镇只有这条夜间公共线路。七公里外的居民正申请夜间出行补助。'],
     end:'把每个人多等的分钟加起来，和保证最后一个人也能回家，会得到同一个答案吗？'}
  ];
  function ladder(){
    let scenario=0,step=0,answers=[];
    function update(){
      const story=cases[scenario];
      const select=`<div class="tools"><h2>虚构情境</h2><select id="case" aria-label="更换情境并重置选择">${cases.map((d,i)=>`<option ${i===scenario?'selected':''} value="${i}">${d.title}</option>`).join('')}</select><button id="again" class="quiet">重来</button></div>`;
      $('#lab').innerHTML=select+panel(story.question,`<p>${story.context}</p>${step<5?`<div class="step"><span class="eyebrow">0${step+1} / 05　${roles[step]}</span><h3>${story.clues[step]}</h3></div><div class="choices">${story.choices.map((s,i)=>`<button data-answer="${i}">${s}</button>`).join('')}</div>`:
        `<div class="step"><span class="eyebrow">复盘 · 你改变了 ${answers.filter((v,i)=>i&&answers[i-1]!==v).length} 次选择</span><h3>${story.end}</h3></div><button id="next">另一个故事 →</button>`}`,'tint')+
        answers.map((v,k)=>`<div class="ledger"><b>${roles[k]}</b><span>${story.clues[k]}</span><strong>${story.choices[v]}</strong></div>`).join('');
      $('#again').onclick=()=>reset(scenario);
      $('#case').onchange=e=>reset(+e.target.value);
      if(step===5)$('#next').onclick=()=>reset((scenario+1)%cases.length);
      document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{answers.push(+b.dataset.answer);step++;update();$('#lab .step').setAttribute('tabindex','-1');$('#lab .step').focus({preventScroll:true})});
    }
    function reset(value){scenario=value;step=0;answers=[];update()}
    update();
  }

  const STORE='tiny-lab.letters.v1';
  const spans=['30 天','100 天','1 年','5 年','10 年'];
  const date=ms=>new Date(ms).toLocaleString('zh-CN',{hour12:false});
  let refreshLetters, letterTimer;
  function letters(){
    $('#lab').innerHTML=`<div class="two">${panel('今日来信',`<textarea id="letter" maxlength="3000" autocomplete="off" spellcheck="false" aria-label="你的信" aria-describedby="privacy" placeholder="今天，我决定……"></textarea>
       <div class="choices"><select aria-label="多久以后打开" id="span">${Tiny.horizons.map((s,i)=>`<option value="${s}">${spans[i]}后</option>`).join('')}</select><button class="mint" id="seal">封存这封信</button></div>
       <p class="hint" id="due"></p><details><summary>读原版实验里的 2031 年回信</summary><p>“我不太记得你今天完成了多少，但我记得你开始把想法留下来了。”</p></details>`)}
       ${panel('本机信箱',`<p id="privacy">信件与备份均为明文。${location.hostname==='mingtat.github.io'?'mingtat.github.io 下其他项目的脚本也可读取信箱。':'同源网页的脚本也可读取信箱。'}请勿写入敏感信息。信箱只保存在本浏览器，换设备、清除数据或关闭隐私窗口可能丢失，请导出备份。开信依据设备时钟，不会发送提醒。</p><div class="choices"><button id="export">导出备份</button><button id="import">合并备份</button><input type="file" id="file" accept=".json,application/json" hidden></div>
        <p id="status" role="status"></p><div id="inbox"></div>`,'tint')}</div>`;
    const status=s=>$('#status').textContent=s;
    const read=()=>Tiny.decode(localStorage.getItem(STORE)??Tiny.encode([]));
    function save(notes){
      localStorage.setItem(STORE,Tiny.encode(notes));
      refreshLetters();
    }
    const error='本机信箱不可用或记录损坏。请检查浏览器本地存储权限和剩余空间。';
    refreshLetters=()=>{
      const now=Date.now();
      $('#due').textContent='现在封存，预计 '+date(Tiny.dueAt(now,$('#span').value))+' 可以打开。';
      clearTimeout(letterTimer);
      try{
        const notes=read();
        if ($('#status').textContent===error) status('');
        $('#export').disabled=!notes.length;
        const pending=notes.find(n=>n.due>now);
        if (pending) letterTimer=setTimeout(refreshLetters,Math.min(pending.due-now+200,2147483647));
        $('#inbox').innerHTML=notes.map((n,i)=>`<div class="entry"><div class="meta">${date(n.created)} 写下</div>
          ${n.due<=now?`<details><summary>打开 ${date(n.due)} 到期的信</summary><p class="letter">${escape(n.body)}</p></details>`:`<p>${date(n.due)} 开启</p>`}
          <button class="bare" data-remove="${i}">删除</button></div>`).join('')||'<p class="hint">还没有来信。</p>';
        document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
          if (!confirm('确定删除这封信？删除后不能从本机恢复。'))return;
          try{const n=notes[+b.dataset.remove]; save(read().filter(x=>JSON.stringify(x)!==JSON.stringify(n)));status('已从本机删除。')}catch{status(error)}
        });
      }catch{
        $('#inbox').innerHTML='';
        status(error);
        $('#export').disabled=true;
      }
    };
    $('#span').onchange=refreshLetters;
    $('#seal').onclick=()=>{
      if(!$('#letter').value.trim()){status('请先写下一句话。');return}
      try{
        const note=Tiny.makeNote($('#letter').value,$('#span').value,Date.now());
        save(Tiny.merge(read(),[note]));
        $('#letter').value='';status('已在本机封存。');
      }catch(e){status(e.message.includes('120')?e.message:error)}
    };
    $('#export').onclick=()=>{
      try{
        const file=URL.createObjectURL(new Blob([Tiny.encode(read())],{type:'application/json'}));
        const anchor=document.createElement('a');anchor.href=file;anchor.download='tiny-lab-letters.json';anchor.click();
        setTimeout(()=>URL.revokeObjectURL(file),30000);status('请妥善保管明文备份。');
      }catch{status(error)}
    };
    $('#import').onclick=()=>$('#file').click();
    $('#file').onchange=async e=>{
      const file=e.target.files[0];if(!file)return;
      e.target.value='';
      try{
        if(file.size>2400000)throw Error('过大');
        const decoded=Tiny.decode(await file.text());
        if(!$('#inbox'))return;
        const current=read(), merged=Tiny.merge(current,decoded);
        save(merged);status(`已合并 ${merged.length-current.length} 封新信，重复的记录已跳过。`);
      }catch{if($('#status'))status('未能合并。请使用本实验导出的 JSON，合计不超过 120 封，并检查本地存储。')}
    };
    refreshLetters();
  }
  function price(){
    const data=[['单次价格','cost',238,1e8],['税后月收入','pay',18000,1e9,1],['每月工作时数','work',160,744,1],['每月通勤时数','travel',20,744],['一年内购买次数','count',12,10000,1,1]];
    $('#lab').innerHTML=`<div class="two">${panel('给一件东西贴上时间价签','<p>预填为虚构例子，请使用同一种货币。</p><div class="fields">'+data.map(d=>field(...d)).join('')+'</div>')}
       ${panel('一笔开销，相当于……','<div id="price-out" role="status"></div><p class="hint">每小时收入按税后月收入除以工作与通勤总时数计算。未扣生活开支，仅用于比较时间成本。</p>','tint')}</div>`;
    function update(){
      try{
        const r=Tiny.price(Object.fromEntries(data.map(d=>[d[1],number(d[1])])));
        $('#price-out').innerHTML=`<div class="value">${fmt(r.hours,3)} <small>小时</small></div><p>计入通勤，每小时收入约 ${fmt(r.hourly,2)}。</p>
        <hr><p>一年买 ${number('count')} 次，共 ${fmt(r.totalPrice,2)}，相当于 ${fmt(r.totalHours,3)} 小时，约 ${fmt(r.totalHours/8,2)} 个八小时工作日。</p>`
      }catch(e){$('#price-out').textContent=e.message}
    }
    $('#lab').oninput=update;update();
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
  window.addEventListener('storage',e=>{if($('#inbox')&&(e.key===STORE||e.key===null))refreshLetters()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('#inbox'))refreshLetters()});
  window.addEventListener('hashchange',()=>{draw();window.scrollTo(0,0)});
  draw();
})();
