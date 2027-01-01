/* History Window • A paired reading exercise. No profiles or answers leave the tab. */
(function(){
  'use strict';
  const first=1895,last=2026;
  const places=[
    ['上海','中国','chn'],['中国','中国','chn'],['日本','日本','jpn'],['美国','美国','usa'],
    ['欧洲','欧洲','gbr'],['非洲','非洲','ken'],['澳大利亚','澳大利亚','aus'],['印度','印度','ind'],['巴西','巴西','bra']
  ];
  const sex=['女性','男性','不指定性别'];
  const families=[
    {label:'按日领薪',condition:'家里按日领薪，少做一天就少一份收入。',
      effects:['谁能抽空照看婴儿？','往返接送会占用几次出工？','没有收入的学习期能维持多久？','谁能保留自己的工钱？','少跑一趟能保住一天工资吗？','停工以后靠哪笔收入？']},
    {label:'经营小店',condition:'家人共同照看一间租来的小店，店里和家里的钱记在一起。',
      effects:['照料和看店如何轮换？','生意最忙时，谁能代为看店？','留店学账和外出学艺，哪个更容易回头？','家庭账本能说明谁有权决定开支吗？','搬走会失去多少老客人？','谁来接手店铺和未付的账？']},
    {label:'季节务农',condition:'家里有忙季和闲季，收入集中在收成之后。',
      effects:['农忙时能否调配照护？','开学时间若正逢农忙，会发生什么？','离开田地去学手艺，要错过几季收成？','地由谁耕种，收益又由谁处置？','去城里的车程会否抵消新机会？','体力下降后，谁来接替农活？']},
    {label:'有储蓄可供学',condition:'家中有一笔积蓄，够支付一年学习费用，再往后需要另想办法。',
      effects:['把储蓄留给以后，眼前的照料谁付？','有了学费，还有哪些入学门槛？','培训结束前，如何验证这门手艺有没有出路？','储蓄写着谁的名字，和谁能动用是一回事吗？','搬家和再学习，积蓄只够选一项怎么办？','积蓄应优先用于居住还是照护？']}
  ];
  const ages=[0,6,18,25,40];
  const phases=[
    {label:'出生与照护',question:'如果家里只能腾出一份时间，你先保住什么？',
      choices:[['亲人轮替','需要知道家人的工时能否错开。'],['请人帮忙','先核查当地是否有照护服务和可负担的价格。']],gap:'出生登记、住址或家庭照护记录'},
    {label:'上学',question:'假设两条路都可行，你会优先争取哪一种？',
      choices:[['争取入学','先找招生章程、收费和实际录取名册。'],['先在家识字','还需核实家里是否有识字的人和可共用的书。']],gap:'当年的入学年龄、学费和学生名册'},
    {label:'职业',question:'如果今天要在学习和挣钱之间分配时间，你会先做什么？',
      choices:[['先学技能','核对培训期限、学费和结业去向。'],['先找有薪工作','要查招工限制、起薪和实际工时。']],gap:'本地招工条件、薪资和录用记录'},
    {label:'婚姻与财产',question:'如果要和另一个人共同生活，你最想先谈妥什么？',
      choices:[['保留独立收入','还需了解谁可以订约、领薪和支配收入。'],['约定共同开支','要查清共同使用和法律归属之间的差别。']],gap:'当时当地适用的法规、契约和实际裁判'},
    {label:'城市与迁移',question:'如果出现新的工作或公共设施，你愿意怎样接近它？',
      choices:[['搬到附近','需比较新旧租金，还要考虑失去的照护网络。'],['留在原地','先查路线、票价与每天往返的时间。']],gap:'两地住址、交通费用和可使用的公共设施'},
    {label:'晚年与支持',question:'假定需要更多照护，你会先安排什么？',
      choices:[['留在熟悉社区','要查社区设施、出行距离与服务价格。'],['与家人同住','先核实住房条件和家人能分出的时间。']],gap:'当地照护设施、家庭支持和实际生活记录'}
  ];
  const phaseFor=age=>age<6?0:age<15?1:age<25?2:age<35?3:age<55?4:5;
  // Evidence for Shanghai is indexed by calendar year. A change of profile
  // changes the question, never the documentary record.
  const shanghai={
    1901:{
      title:'六岁，离校门还有几步？',
      fact:'1901 年，清廷下令各地书院改设学堂。上海已有女校先例，1898 年开办的经正女学曾要求 8 至 11 岁申请者略识字，年长一组还要读得懂书信。',
      limit:'六岁低于这份早期章程的年龄门槛。不能据此认定 1901 年全上海的女校都用同一规则，也没有这名孩子的入学记录。',
      refs:[['山东大学 · 1901 年兴学谕令','https://www.view.sdu.edu.cn/info/1018/39604.htm'],
        ['王纾然 · 上海女学的入学条件','https://zgjy.ecnu.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=122#page=15']]
    },
    1913:{
      title:'读过女校，就能当老师吗？',
      fact:'上海务本女塾曾在 1904 年增设师范科培养女教师。1913 年学校捐归县立，改名为上海县立第一女子高等小学校。',
      limit:'能查到师资培养的先例和当年的改制。没有资料证明 1913 年仍按原章招生，更无从断定个人能否取得教职、薪水多少。',
      refs:[['陕西师范大学女性研究中心 · 务本女中沿革','https://wsc.snnu.edu.cn/info/1018/1223.htm']]
    },
    1920:{
      title:'谁在决定婚事，谁能支配钱？',
      fact:'1920 年，顾焰在《新妇女》讨论婚姻选择，提出经济独立和共同负担的重要。另一个时间点值得对照，国民党二大关于女子财产继承权的决议在 1926 年才出现。',
      limit:'前者是刊物上的主张，后者发生在六年以后。两者都不能证明一个 1920 年的上海家庭怎样分产，或已婚女性在具体案件中能拿到多少。',
      refs:[['中研院近史所 · 《新妇女》研究，页 53、注 80','https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_1489.pdf#page=25'],
        ['清华大学校史馆 · 女子继承权的时间线','https://xsg.tsinghua.edu.cn/info/1003/3412.htm']]
    },
    1935:{
      title:'一座新体育场，离谁更近？',
      fact:'江湾体育场从 1934 年 8 月开始兴建，1935 年 10 月建成并投入使用。新场地包括体育场、体育馆和游泳馆。',
      limit:'建成日期没有告诉我们普通家庭住在哪里、怎样前往、能否承担票价，更没有留下这个家庭到访的证据。',
      refs:[['上海市体育局 · 江湾体育场','https://tyj.sh.gov.cn/zsdw/20090703/0027-66798.html']]
    }
  };
  const years=Array.from({length:last-first+1},(_,i)=>first+i);
  const profile=(born,place,gender,family)=>({born,place,gender,family});
  const fresh=year=>[profile(year,0,0,0),profile(year,2,1,1),profile(year,3,0,3)];
  const identity=p=>[p.born,p.place,p.gender,p.family].join('.');
  const tags=['甲','乙','丙'];
  const clamp=(v,l,h)=>Math.min(h,Math.max(l,v));
  const validYear=n=>Number.isInteger(n)&&n>=first&&n<=last;
  const ageLabel=n=>n?n+' 岁':'出生';
  const highlight=(p,t)=>p.born===1895&&p.place===0&&p.gender===0&&shanghai[t];
  const axes=[
    ['life_expectancy_female','女性出生时预期寿命','岁','按该年死亡率推算，不能预测个人寿命。'],
    ['mean_years_in_school_women_25_years_and_older','25 岁及以上女性平均受教育','年','成年女性的经历不能代替儿童当年的入学率。'],
    ['females_aged_15plus_employment_rate_percent','15 岁及以上女性就业人口比','%','分母包含没有参加劳动市场的人。']
  ];
  function statistic(p,age,t,env){
    const idx=phaseFor(age),d=window.YEARBOOK;
    if(!d||p.gender!==0||idx>2)return '';
    const code=places[p.place][2],[key,title,unit,limit]=axes[idx];
    const v=d.series?.[key]?.[code]?.[t-first];
    if(!Number.isFinite(v)||!d.sources?.[key])return '';
    return `<p class="voy-side">统计${t===last?'预测':'估计'}　${env.safe(d.names[code])} · ${title} ${+v.toFixed(2)} ${unit}。${limit} ${env.link(['Gapminder',d.sources[key]])}</p>`;
  }
  function lookup(p,t,env){
    const [,region]=places[p.place],rows=env.items[t]||[],idx=phaseFor(t-p.born);
    const themes=[/家庭|医疗|日常/,/教育|文艺|科学/,/工作|商业|工业|教育/,/财产|家庭|权利|公共生活|社会与变迁/,/交通|城市|环境|日常/,/医疗|日常|公共生活/][idx];
    // The broader chronicle also contains annual awards and railway tables.
    // Favour a topic aligned with the person's age and records of daily life.
    const rank=row=>(p.place===0&&row.p.includes('上海')?8:0)+(themes.test(row.t)?3:0)
      +(p.gender===0&&row.t.startsWith('女性')?2:0)-(row.nobel?3:0)
      -(row.r==='日本'&&row.t==='交通'&&idx!==4?1:0);
    const related=rows.map((row,index)=>({row,index})).filter(o=>o.row.r===region)
      .sort((a,b)=>rank(b.row)-rank(a.row));
    if(related.length)return related[0];
    return {row:env.views(t).find(row=>row.r===region),index:-1};
  }
  function testimony(p,t,env){
    const {safe,link}=env;
    const local=p.place===0&&shanghai[t],age=t-p.born;
    const benchmark=statistic(p,age,t,env);
    if(local){
      return `<div class="voy-kicker">史料　/　上海 · ${t}</div>
        <h3>${highlight(p,t)?local.title:'上海，同年的一份记录'}</h3><p>${local.fact}</p>
        <p class="voy-cite">${local.refs.map(r=>link(r)).join('　')}</p>${benchmark}
        <p class="voy-gap"><b>证据边界</b>　${highlight(p,t)?local.limit:'这份材料没有记录这个人的经历，也未说明相同机会如何分配。'}</p>`;
    }
    const {row,index}=lookup(p,t,env);
    if(!row)return `<p class="voy-gap"><b>暂无同期资料</b>　不能补写个人经历。</p>`;
    const type=index<0?(t===last?'统计预测':'统计估计'):'同期史料';
    const scope=p.place===0&&!row.p.includes('上海')?'这是中国同期背景，未必发生在上海。':
      [4,5].includes(p.place)?'单一地点不能代表整片地区。':index<0?'总体统计不能代表单个家庭。':'同期发生也不等于亲历。';
    return `<div class="voy-kicker">${type}　/　${safe(row.p)} · ${safe(row.t)}</div>
      <h3>${safe(row.h)}</h3><p>${safe(row.b)}</p><p class="voy-cite">${row.source}
      ${index>=0?`<button data-vsee="${t},${index}">查看同年另一地 ↗</button>`:''}</p>${benchmark}
      <p class="voy-gap"><b>证据边界</b>　${scope}要了解个人处境，还需核对${phases[phaseFor(age)].gap}。</p>`;
  }
  function profileForm(p,i,tri){
    const select=(name,key,values,labels=values)=>`<label>${name}<select data-vperson="${i}" data-vfield="${key}" aria-label="${tags[i]} · ${name}">
      ${values.map((v,k)=>`<option value="${v}" ${p[key]===v?'selected':''}>${labels[k]}</option>`).join('')}</select></label>`;
    const opt=(name,k,labels)=>select(name,k,labels.map((_,j)=>j),labels);
    return `<fieldset><legend>${tri?tags[i]+'　/　':''}虚构起点</legend>
      ${select('出生年','born',years)}${opt('地区','place',places.map(v=>v[0]))}
      ${opt('性别','gender',sex)}${opt('家庭背景','family',families.map(v=>v.label))}</fieldset>`;
  }
  // The user chooses a question to pursue. Neither option claims the
  // named institution was available to this particular household.
  const shanghaiPaths={
    1901:['六岁尚小，你会优先争取什么？',
      ['查附近女校资格','先找 1901 年各校实际招生办法，再把年龄和费用放在一起比较。'],
      ['请人教识字','若识字是将来的门槛，谁有时间教？家庭需要承担什么费用？']],
    1913:['如果想靠自己的劳动生活，会先走哪一步？',
      ['问师范科去向','改制后学制可能变化。找当年招生简章和毕业生任教名单。'],
      ['打听带薪学徒','先查招工告示中的资格、待遇和学习时数，不能用教师的薪资类推。']],
    1920:['如果要谈婚事，先厘清哪笔钱？',
      ['自己的工钱','找薪资与收支记录，区分领到工资和能自己支配工资。'],
      ['娘家的财产','先查当时适用的分产规则和本地案例，不能把 1926 年的决议提前使用。']],
    1935:['要判断江湾的新设施有没有改变生活，你先算什么？',
      ['往返车程','用当时住址、路线与班次估算，不能套用今天的交通图。'],
      ['一家人的花费','查活动入场规则和票价，还应考虑照料安排与可能少挣的工钱。']]
  };
  const householdPaths=[
    [['商量换班','向同事换班会不会减少工钱？先找雇主的排班办法。'],['问能否减免学费','先查减免条件，省下学费也未必能解决接送。'],
     ['先做日结工作','要查实际工时和结账周期。短期有收入，长期学习时间可能变少。'],['留下应急钱','先查这笔工钱实际由谁领取、谁能动用。'],
     ['比较沿途工价','如果换工要多走一程，加薪能抵掉失去的时间吗？'],['谈减工时','要了解是否能减少工时，以及收入减少后由什么补足。']],
    [['错峰照看店铺','把客流时段和照护时段叠在一起，找出还缺谁帮忙。'],['在店里学记账','学会记账和有正式入学资格是两件事，须分开查证。'],
     ['在店里学经营','要弄清是否有个人工钱，以及学到的本领能否带到别处。'],['分开店账与家账','分账能让开支更清楚，财产归属还要看契约及当地规则。'],
     ['沿用旧店再送货','须核对送货范围、费用和客户是否愿意等候。'],['带人接手店铺','账本、租约和客户关系未必能一并交给接手人。']],
    [['农忙时请亲友帮忙','要查明能帮忙的亲友是否正逢同一个忙季。'],['争取农闲授课','先看附近有没有季节授课记录及如何招生。'],
     ['农闲外出学手艺','学习期限、往返时间和下一个农忙季能否接上？'],['谈妥收成分配','耕种、收款和土地权属要分别核实，不能互相代替。'],
     ['先试季节往返','要把收获月份和交通班次放在一起，找出一年中不便往来的时段。'],['交换农活与照护','先问邻里能否提供这种安排，又会要求怎样的回报。']],
    [['保留教育积蓄','如果不动用这笔储蓄，眼前的照料成本落在谁身上？'],['为下一年筹学费','需要调查学费、书本和路费，第二年能否续读也很重要。'],
     ['预付一年培训费','先看同一课程往届学生的职业去向，不能仅凭招生宣传。'],['约定储蓄用途','先区分存款名义人、实际出资人和能提取存款的人。'],
     ['用积蓄再学一门技能','再学习挤占搬迁预算，需要核实新技能在附近是否有用。'],['预留照护费用','要查到本地照护费用，还需要判断这笔储蓄能覆盖多久。']]
  ];
  const genderQuestions=[
    ['照护工作会不会只落在女性身上？','女童和男童的入学条件相同吗？','女性是否能报名、受训并领取同样的报酬？','女性对自己收入的支配权如何落实？','女性能否在需要的时段独自使用这些设施？','谁来支付女性的晚年照护费用？'],
    ['家人对男婴的照护安排有差别吗？','男童入学是否还取决于家里的用工？','家中对男性收入的期待会不会挤压学习时间？','男子是否可以独立决定收入用途？','男性的工作地点是否限制家庭搬迁？','男性能否依靠自己的积蓄生活？']
  ];
  function pathFor(p,t){
    const age=t-p.born;
    if(highlight(p,t))return shanghaiPaths[t];
    const idx=phaseFor(age),phase=phases[idx];
    const other=householdPaths[p.family][idx];
    // Each background trades one age-specific option for a household one.
    const retained=idx===2?(p.family===0?0:1):p.family===0||p.family===3?1:0;
    return [phase.question,phase.choices[idx===0?1:retained],other];
  }
  function prompt(p,t){
    const idx=phaseFor(t-p.born),family=families[p.family];
    const gender=genderQuestions[p.gender]?.[idx]||'先查材料是否按性别区分。';
    return `<div class="voy-kicker">虚构设定　/　${sex[p.gender]} · ${family.label}</div>
      <p>${family.condition}${family.effects[idx]}${gender}</p>
      <h4>${pathFor(p,t)[0]}</h4>`;
  }
  const optionsFor=(p,t)=>[...pathFor(p,t).slice(1),['证据还不够','先补资料，再判断这些路是否真实存在。']];
  function chip(id,title,active){
    return `<button data-vaction="${id}" ${id==='solo'||id==='three'?`data-voyage-mode="${id}"`:''} aria-pressed="${active}">${title}</button>`;
  }
  window.voyage=function(root,env){
    if(!root)return;
    const birth=validYear(env.y)?env.y:first;
    let people=fresh(birth),tri=env.mode==='three',offset=birth+6<=last?6:0;
    let start=birth,end=Math.min(last,birth+40),pointer=birth+offset,expanded=false;
    const book=new Map();
    const q=s=>root.querySelector(s);
    const key=(i,t)=>i+':'+identity(people[i])+':'+t;
    const jumpYear=t=>{
      pointer=t;start=Math.min(t,start);end=Math.max(t,end);
    };
    function card(i,t){
      const p=people[i],age=t-p.born;
      const label=tri?`${tags[i]}　${places[p.place][0]}`:`${t} 年`;
      if(age<0)return `<article><h3>${label}</h3><p>${p.born} 年才出生。此处不代写尚未发生的生活。</p></article>`;
      if(!validYear(t))return '';
      const choice=book.get(key(i,t)),options=optionsFor(p,t);
      return `<article class="voy-unit"><div class="voy-date"><b>${label}</b><span>${ageLabel(age)}　/　${phases[phaseFor(age)].label}</span></div>
        <div class="voy-archive">${testimony(p,t,env)}</div>
        <div class="voy-idea">${prompt(p,t)}
          <div class="voy-tools">${options.map(([name],k)=>`<button data-vpick="${i},${t},${k}" aria-pressed="${choice===k}">${name}</button>`).join('')}</div>
          <p class="voy-answer" role="status">${options[choice]?.[1]||''}</p></div>
        </article>`;
    }
    function yearsNav(p){
      const available=ages.filter(a=>p.born+a<=last);
      return `<div class="voy-picker"><div class="voy-stops">${ages.map(a=>{
        const t=p.born+a;
        return `<button data-vage="${a}" aria-pressed="${!expanded&&offset===a}" ${t>last?'disabled':''}>
          <span>${ageLabel(a)}<em> · </em><i>${phases[phaseFor(a)].label}</i></span>
          <strong>${t>last?'—':t}</strong><small>${t>last?'暂无资料':book.has(key(0,t))?'已作选择':!expanded&&offset===a?'正在读':'查看'}</small></button>`;
      }).join('')}</div><div class="voy-tools">
        ${available.length>1?chip('all',expanded?'收回单个节点':'展开可读节点',expanded):''}
        ${available.length<ages.length?'<small>资料止于 2026 年，之后留白。</small>':''}</div></div>`;
    }
    function rangeNav(){
      const selector=(name,field,value)=>`<label>${name}<select data-vlimit="${field}">${years.map(y=>`<option ${y===value?'selected':''}>${y}</option>`).join('')}</select></label>`;
      return `<div class="voy-range">
        <div class="voy-tools">${selector('起年','from',start)}${selector('止年','to',end)}
          <button data-vaction="fit">从最早出生年看起</button></div>
        <div class="voy-clock"><button data-vaction="prev" aria-label="上一年">−</button><output id="voyNow" for="voyYear"></output>
          <input id="voyYear" aria-label="三地共同观察年" type="range" min="${start}" max="${end}" value="${pointer}" ${start===end?'disabled':''}>
          <button data-vaction="next" aria-label="下一年">＋</button></div>
        <div class="voy-tools"><small>快进到甲的</small>${ages.filter(a=>a+people[0].born<=last).map(a=>
          `<button data-vtime="${people[0].born+a}">${ageLabel(a)}</button>`).join('')}</div></div>`;
    }
    function reflect(){
      const observations=[];
      people.slice(0,tri?3:1).forEach((p,i)=>{
        years.forEach(t=>{
          const choice=book.get(key(i,t));
          if(choice!==undefined)observations.push({i,t,name:optionsFor(p,t)[choice][0],age:t-p.born});
        });
      });
      const here=observations.filter(o=>o.t===pointer);
      const now=tri?`<p>${here.length?`${pointer} 年　`+here.map(o=>`${tags[o.i]} · ${o.name}`).join('　'):'分别做选择，再对照三人的考虑。'}
        ${here.length>=2?'只改变一个人的家庭背景再试一次，哪些决定会改变？':''}</p>`:'';
      q('.voy-log').innerHTML=now+(observations.length?`<details><summary>这些起点下的 ${observations.length} 次选择</summary>
        <div class="voy-tools">${observations.sort((a,b)=>a.t-b.t||a.i-b.i).map(o=>
          `<button data-vreturn="${o.t}">${o.t} · ${tags[o.i]} ${ageLabel(o.age)} · ${o.name}</button>`).join('')}</div>
        <button data-vaction="clear">清除全部选择</button></details>`:'');
    }
    function renderCards(){
      const group=q('.voy-cards');
      if(tri){
        q('#voyYear').value=pointer;q('#voyNow').textContent=pointer;
        q('[data-vaction="prev"]').disabled=pointer===start;
        q('[data-vaction="next"]').disabled=pointer===end;
        root.querySelectorAll('[data-vtime]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.vtime===pointer)));
        group.innerHTML=people.map((_,i)=>card(i,pointer)).join('');
      }else{
        const p=people[0];
        group.innerHTML=(expanded?ages:[offset]).filter(a=>p.born+a<=last).map(a=>card(0,p.born+a)).join('');
      }
      reflect();
    }
    function draw(){
      root.classList.add('voy');
      root.innerHTML=`<div class="hwTitle"><h2>如果我出生在那一年？</h2>
        <div class="voy-tools">${chip('solo','一个人的四个路口',!tri)}${chip('three','三地同行',tri)}</div></div>
        <p class="voy-lead">把虚构的生活放回有据可查的年代。${tri?'拖动同一条时间轴，看看三个人各自到了哪一步。':'从出生走到 6、18、25 和 40 岁，试着为每个路口做一次选择。'}</p>
        <div class="voy-tools voy-start"><button data-vaction="example">从 1895 年上海女孩开始</button>
        <button data-vaction="main">用主时间轴年份${tri?'作甲的出生年':'作出生年'}</button>
        <small>人物和选项均为假设，年龄按年份差估算，未推定寿命或真实经历。</small></div>
        <div class="voy-forms ${tri?'voy-three':''}">${people.slice(0,tri?3:1).map((p,i)=>profileForm(p,i,tri)).join('')}</div>
        ${tri?rangeNav():yearsNav(people[0])}
        <div class="voy-cards ${tri?'voy-three':''}"></div>
        <div class="voy-log"></div>
        <small>选择仅在本页保留。改起点后按新条件重做，改回原条件可再看之前的判断。刷新或离开实验后清空。</small>`;
      renderCards();
    }
    function updatePerson(i,field,v){
      people[i][field]=v;
      if(field==='born'){
        if(!i&&v+offset>last)offset=v+6<=last?6:0;
        if(tri){start=Math.min(v,start);end=Math.max(end,Math.min(last,v+40));jumpYear(Math.max(pointer,v))}
        else{start=v;end=Math.min(last,v+40);pointer=v+offset}
      }
      draw();
    }
    root.onchange=e=>{
      const {vperson,vfield,vlimit}=e.target.dataset;
      const v=+e.target.value;
      if(vfield){
        updatePerson(+vperson,vfield,v);
        q(`[data-vperson="${vperson}"][data-vfield="${vfield}"]`)?.focus({preventScroll:true});
      }else if(vlimit){
        if(vlimit==='from'){start=v;end=Math.max(v,end)}else{end=v;start=Math.min(v,start)}
        pointer=clamp(pointer,start,end);draw();q(`[data-vlimit="${vlimit}"]`)?.focus({preventScroll:true});
      }
    };
    root.oninput=e=>{
      if(e.target.id==='voyYear'){pointer=+e.target.value;renderCards()}
    };
    root.onclick=e=>{
      const b=e.target.closest('button');if(!b||b.disabled)return;
      const d=b.dataset,action=d.vaction;
      if(d.vpick){
        const [i,t,k]=d.vpick.split(',').map(Number);
        book.set(key(i,t),k);
        const section=b.closest('.voy-idea');
        section.querySelectorAll('[data-vpick]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
        section.querySelector('.voy-answer').textContent=optionsFor(people[i],t)[k][1];
        if(!tri){
          const mark=q(`[data-vage="${t-people[0].born}"] small`);
          if(mark)mark.textContent='已作选择';
        }
        reflect();return;
      }
      if(d.vsee){env.go(...d.vsee.split(',').map(Number));return}
      if(d.vage!==undefined){offset=+d.vage;expanded=false;pointer=people[0].born+offset;draw();return}
      if(d.vtime){jumpYear(+d.vtime);draw();return}
      if(d.vreturn){
        const t=+d.vreturn;
        if(!tri&&ages.includes(t-people[0].born)){offset=t-people[0].born;expanded=false}
        else tri=true;
        jumpYear(t);draw();q('.voy-cards').scrollIntoView({block:'start'});return;
      }
      switch(action){
        case 'solo':tri=false;break;
        case 'three':
          if(!tri){
            pointer=people[0].born+offset;
            start=Math.min(start,...people.map(p=>p.born));
            end=Math.max(end,...people.map(p=>Math.min(last,p.born+40)));
          }
          tri=true;break;
        case 'example':people=fresh(first);offset=6;expanded=false;start=1895;end=1935;pointer=1901;break;
        case 'main':{
          const t=+document.querySelector('#hwY')?.value;
          if(validYear(t))updatePerson(0,'born',t);
          return;
        }
        case 'all':expanded=!expanded;break;
        case 'fit':start=Math.min(...people.map(p=>p.born));end=last;pointer=start;break;
        case 'prev':case 'next':pointer=clamp(pointer+(action==='next'?1:-1),start,end);renderCards();return;
        case 'clear':book.clear();break;
        default:return;
      }
      draw();
    };
    draw();
  };
})();
