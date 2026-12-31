# 历史之窗 · 1895–2026

[进入历史之窗](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window)　·　[其他实验](README.md)

同一年的几件事，彼此可能并不相识。在 1895 年的北京，有人来参加会试。在京都，有人第一次坐上街头的电车。在马里兰的一份报纸上，有人打听一辆旧自行车还能抵多少钱。

**132 年，994 条纪事，每年 7 至 14 条。** 每年都能读到中国、日本、欧洲、美国、非洲和澳大利亚的记录。各地史料分布并不均匀。日本有一条贯穿多年的公共交通线，非洲取材涉及多个国家的社会、殖民、独立和日常生活，欧洲包含按奖项年份整理的科学与文学记录。六个观察范围有大有小，用来并读不同地方的生活，并不代表每个国家。

## 怎么读

- 点击一条记录里的「与此同时」，保留这件事，再翻到同一年另一地区的记录。点击右侧的「从这里继续」，就以它为下一次阅读的起点。只比较年份，不暗示事件之间存在因果联系。
- 想知道女性何时能继承、管理和处分财产，可以在主题漫游里依次阅读英国、美国、卢旺达、肯尼亚和塞拉利昂的记录。法律文字与实际处境可能不同。选择女性教育、工作或公共生活，会切换下方的统计指标。
- 点击卡片下方的来源可读政府公报、报刊影像、大学或博物馆档案、研究报告及机构年表。部分链接通向整份年表，请在原文中搜索年份、地名或人名。文学卡片里的问题是阅读提示。奖项的归属年可能早于公布年份，研究和作品也可能在此之前很久就已完成。

## 底表和口径

[逐年纪事、来源和数表](years.js) 包含 946 条，原来的 [八年专题](history-data.js) 保留 48 条。统计卡不计入纪事总数。每条新纪事依序记录来源编号、观察范围、地点、主题、标题、正文。来源编号对应同一文件的 `refs`。来源有些是一手资料，有些是后来的机构整理，原件的可用性由各机构维护。

[Gapminder Fast Track](https://github.com/open-numbers/ddf--gapminder--fasttrack) 和 [Systema Globalis](https://github.com/open-numbers/ddf--gapminder--systema_globalis) 提供 12 个地区的序列，采用资料库的地区定义回溯，早年往往为重建值或插值。部分近期值含预测，2026 年按估计或预测阅读。横轴为公历年，数组下标 0 对应 1895。缺值保留为空，折线不跨缺口，本站不另作插值。下表指向提取时的具体版本。

| 指标 | 单位与含义 | 有值的地区年度数 |
| --- | --- | ---: |
| [人口](https://github.com/open-numbers/ddf--gapminder--fasttrack/blob/1f82fd693b2cf3cdba4e55c1a3770350d01b6c30/countries_etc_datapoints/ddf--datapoints--pop--by--country--time.csv) | 人 | 1584 |
| [家庭人均每日收入或消费](https://github.com/open-numbers/ddf--gapminder--fasttrack/blob/1f82fd693b2cf3cdba4e55c1a3770350d01b6c30/countries_etc_datapoints/ddf--datapoints--mincpcap_cppp--by--country--time.csv) | 2021 年购买力平价国际元，平均数不能代替工资中位数 | 1584 |
| [出生时预期寿命](https://github.com/open-numbers/ddf--gapminder--fasttrack/blob/1f82fd693b2cf3cdba4e55c1a3770350d01b6c30/countries_etc_datapoints/ddf--datapoints--lex--by--country--time.csv) | 按当年死亡率推算的岁数 | 1584 |
| [总和生育率](https://github.com/open-numbers/ddf--gapminder--fasttrack/blob/1f82fd693b2cf3cdba4e55c1a3770350d01b6c30/countries_etc_datapoints/ddf--datapoints--children_per_woman_total_fertility--by--country--time.csv) | 假定维持当年的分年龄生育率，每名女性预期生育的孩子数 | 1584 |
| [女性议席占比](https://github.com/open-numbers/ddf--gapminder--fasttrack/blob/1f82fd693b2cf3cdba4e55c1a3770350d01b6c30/countries_etc_datapoints/ddf--datapoints--wn_bothhouses_c--by--country--time.csv) | 全国议会两院合计，百分比 | 694 |
| [女性平均受教育年限](https://github.com/open-numbers/ddf--gapminder--systema_globalis/blob/ee190605fdec9d1c35c38e18e869a400a5818fe6/countries-etc-datapoints/ddf--datapoints--mean_years_in_school_women_25_years_and_older--by--geo--time.csv) | 25 岁及以上女性，年 | 480 |
| [女性就业人口比](https://github.com/open-numbers/ddf--gapminder--systema_globalis/blob/ee190605fdec9d1c35c38e18e869a400a5818fe6/countries-etc-datapoints/ddf--datapoints--females_aged_15plus_employment_rate_percent--by--geo--time.csv) | 15 岁及以上女性中的就业比例，百分比 | 432 |
| [女性出生时预期寿命](https://github.com/open-numbers/ddf--gapminder--systema_globalis/blob/ee190605fdec9d1c35c38e18e869a400a5818fe6/countries-etc-datapoints/ddf--datapoints--life_expectancy_female--by--geo--time.csv) | 岁 | 924 |
| [专利申请量](https://github.com/open-numbers/ddf--gapminder--systema_globalis/blob/ee190605fdec9d1c35c38e18e869a400a5818fe6/countries-etc-datapoints/ddf--datapoints--patent_applications_total--by--geo--time.csv) | 件，申请与授权分开 | 514 |
| [人均 GDP](https://github.com/open-numbers/ddf--gapminder--fasttrack/blob/1f82fd693b2cf3cdba4e55c1a3770350d01b6c30/countries_etc_datapoints/ddf--datapoints--gdp_pcap--by--country--time.csv) | 2021 年购买力平价国际元，衡量产出 | 1584 |

### 一篮商品和一小时工作

- [明尼阿波利斯联储](https://www.minneapolisfed.org/about-us/monetary-policy/inflation-calculator/consumer-price-index-1800-) 的美国年度 CPI 以 1967 为基期。早于 1913 年的读数为历史估计。2026 年采用联储以第三季度同比推算的数值。换算金额等于原金额乘以目标年指数，再除以原年指数。反映的是平均物价，某一种商品可能走出完全不同的价格曲线。
- [美国劳工部](https://www.dol.gov/agencies/whd/minimum-wage/history/chart) 的原覆盖雇员联邦最低时薪，按年末适用档位。1938 年以前没有这条序列。等值工作小时为当年美元金额除以该时薪，未扣税费，不反映州标准或实际发薪。
- [席勒历史股价序列](https://github.com/datasets/s-and-p-500/blob/main/data/data.csv) 取每年一月价格列，早期为历史衔接序列，不含分红。购买力换算不使用股价。
- [Natural Earth 海岸轮廓](https://github.com/topojson/world-atlas) 转为点阵，用来示意区域。坐标近似，部分条目按国家或区域落点，不描绘历史国界。

## 逐年入口

| 年份 | 纪事 | 这一年可以先看 |
| --- | ---: | --- |
| [1895](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1895) | 8 | 北京 · 来京应试的人，把考题放到了一边 ／ 京都 · 街上的车，接上了电 |
| [1896](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1896) | 7 | 雅典 · 谁能站上运动场？ ／ 北京 · 设一所大学的提案 |
| [1897](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1897) | 7 | 波士顿 · 把街上的轨道移到地下 ／ 英国与荷兰 · 用不同的方法量同一个比值 |
| [1898](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1898) | 7 | 巴黎 · 半年内，两种新元素 ／ 北京 · 京师大学堂创办 |
| [1899](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1899) | 7 | 海牙 · 争端有了常设仲裁机构 ／ 香港 · 一块石头有了保护条例 |
| [1900](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1900) | 7 | 美国 · 普查表问失业几个月 ／ 德国 · 能量也能按份计数吗？ |
| [1901](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1901) | 7 | 香港 · 一张差饷单背后的条例 ／ 神户、马关 · 山阳铁路通到马关 |
| [1902](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1902) | 7 | 北京 · 一所大学的八十四节章程 ／ 东京 · 六公里多的新线 |
| [1903](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1903) | 7 | 北京 · 谁站在合影里？ ／ 东京 · 新桥到品川有了市内电车 |
| [1904](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1904) | 7 | 香港 · 从坚尼地城坐到筲箕湾 ／ 东京 · 中野方向开行电车 |
| [1905](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1905) | 7 | 上海 · 换一家书局再印一次 ／ 大阪、神户 · 阪神电车开业 |
| [1906](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1906) | 8 | 芬兰 · 选票的另一面是候选人名单 ／ 上海 · 把疆域装进二十五幅彩图 |
| [1907](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1907) | 8 | 芬兰 · 议会里有了十九位女性 ／ 上海 · 印书馆里的小学 |
| [1908](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1908) | 7 | 北京 · 一笔退款与一张留学计划 ／ 京都 · 市营电车拿到了铺轨许可 |
| [1909](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1909) | 8 | 牛津 · 女导师有了自己的组织 ／ 北京 · 计划中的一百，榜上的四十七 |
| [1910](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1910) | 8 | 牛津 · 在这里读书，算大学的学生吗？ ／ 香港 · 红磡以北的一条铁路线 |
| [1911](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1911) | 7 | 北京 · 清华园里的留学预备教育 ／ 东京、名古屋 · 中央本线贯通名古屋 |
| [1912](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1912) | 7 | 香港 · 港岛开了一所大学 ／ 京都 · 市营电车开上四条通 |
| [1913](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1913) | 7 | 北京 · 读完预科，还要再考吗？ ／ 东京 · 京王开始营业 |
| [1914](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1914) | 13 | 牛津 · 走进讲堂不必有人陪同 ／ 北京 · 从一次演说到学校的精神 |
| [1915](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1915) | 8 | 牛津 · 从听课到受邀授课 ／ 上海 · 封面上还少一个「新」字 |
| [1916](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1916) | 7 | 北京 · 学校借钱盖楼 ／ 京都 · 电车里第一次出现广告 |
| [1917](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1917) | 8 | 牛津 · 谁来支付考试费用？ ／ 中国 · 翻到第三卷的最后一期 |
| [1918](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1918) | 7 | 英国 · 一张要看年龄与财产的选票 ／ 中国 · 一篇小说出现在第四卷第五号 |
| [1919](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1919) | 7 | 北京 · 学生集会，工人随后加入 ／ 东京 · 从东京站直达中野 |
| [1920](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1920) | 14 | 上海 · 一份德文著作有了完整的中文本 ／ 京都 · 电车与电力归在同一个部门 |
| [1921](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1921) | 7 | 浙江萧山 · 村里的农民大会 ／ 神奈川 · 茅崎与寒川之间铺通铁路 |
| [1922](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1922) | 8 | 英国 · 夫妻可以互相继承吗？ ／ 江西安源 · 矿工和铁路工人一起停工 |
| [1923](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1923) | 7 | 京汉铁路沿线 · 两万多人停下列车 ／ 东京 · 目黑蒲田电铁开业 |
| [1924](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1924) | 7 | 广州 · 给乡村组织者开的讲习所 ／ 日本 · 元旦生效的轨道法 |
| [1925](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1925) | 7 | 上海、广州与香港 · 从上海的抗议到两地罢工 ／ 东京 · 山手线终于绕成一圈 |
| [1926](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1926) | 8 | 英国 · 拥有之后，谁能决定转让？ ／ 上海 · 三次起义的开端 |
| [1927](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1927) | 7 | 湖南 · 把乡村里的变化写成报告 ／ 东京 · 浅草到上野走地下 |
| [1928](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1928) | 8 | 英国 · 十年后，选票的条件拉齐了 ／ 井冈山 · 田地如何分配，写进土地法 |
| [1929](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1929) | 7 | 江西南部 · 从井冈山到赣南 ／ 东京、下关 · 两趟特急有了名字 |
| [1930](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1930) | 7 | 上海 · 写作者结成「左联」 ／ 东京、神户 · 一趟名叫燕的超特急 |
| [1931](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1931) | 7 | 江西瑞金 · 瑞金的临时政府 ／ 群马、新潟 · 清水隧道接通上越线 |
| [1932](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1932) | 7 | 陕西与甘肃交界 · 陕甘边的队伍改编 ／ 京都 · 有电线却没有钢轨的车 |
| [1933](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1933) | 7 | 四川通江、南江与巴中 · 三个县连成一片根据地 ／ 东京、成田 · 从上野公园一路到成田 |
| [1934](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1934) | 7 | 湘江 · 渡江前后的人数 ／ 京都 · 下火车后到哪里问路 |
| [1935](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1935) | 7 | 北平 · 学生走出校园 ／ 名古屋、岐阜 · 先连起线路，再合并公司 |
| [1936](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1936) | 7 | 西安 · 西安事变与谈判 ／ 日本关西 · 盛夏车厢有了冷气 |
| [1937](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1937) | 7 | 北平卢沟桥 · 卢沟桥的七月七日 ／ 京都 · 电车和巴士一起做调查 |
| [1938](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1938) | 7 | 香港 · 挂着公司招牌的办事处 ／ 京都 · 只在早高峰开的快车 |
| [1939](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1939) | 7 | 河北唐县 · 加拿大医生在唐县的最后一年 ／ 京都 · 限汽油，巴士也停了 |
| [1940](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1940) | 7 | 丹麦与挪威 · 战争越过北海 ／ 延安 · 一支来自东南亚的探访团 |
| [1941](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1941) | 7 | 东欧 · 东线战事扩大 ／ 香港与广东 · 被困香港的作家们 |
| [1942](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1942) | 7 | 华沙 · 从隔离区被强行带走的人 ／ 延安 · 作品写给谁看？ |
| [1943](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1943) | 7 | 华沙 · 被围困者的抵抗 ／ 陕甘宁边区 · 十天之内的两份决定 |
| [1944](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1944) | 7 | 延安 · 美军观察组来到延安 ／ 京都 · 巴士用的木炭开始自己生产 |
| [1945](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1945) | 7 | 重庆 · 从八月底谈到双十节 ／ 日本 · 运输与通信分家 |
| [1946](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1946) | 7 | 北平 · 学生为同学走上街头 ／ 京都 · 学生回数票停售 |
| [1947](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1947) | 7 | 南京与北平 · 四座城市的学生在南京会合 ／ 京都 · 卡车改装后载客 |
| [1948](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1948) | 7 | 香港与北平 · 一批批从香港北上的旅客 ／ 京都 · 同一年，两次改票价 |
| [1949](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1949) | 7 | 北京 · 学校的大门向谁打开？ ／ 京都 · 团体出门可以包车 |
| [1950](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1950) | 7 | 北京 · 婚姻中的选择权 ／ 新宿、箱根 · 从新宿一车坐到温泉乡 |
| [1951](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1951) | 7 | 北京与天津 · 大学教师参加学习会 ／ 京都 · 学生早上坐校车，游人晚上看古都 |
| [1952](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1952) | 7 | 成都与重庆 · 沿着铁轨从成都到重庆 ／ 日本关西 · 冬天的车厢恢复供暖 |
| [1953](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1953) | 7 | 全国高校 · 院系调整后扩大招生 ／ 京都 · 一整天，全市每条巴士线 |
| [1954](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1954) | 8 | 北京 · 平等延伸到家庭内部 ／ 日本关西 · 坐特急时看电视 |
| [1955](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1955) | 7 | 中国内地 · 一套全集要出多少年？ ／ 京都 · 观光巴士有了固定班次 |
| [1956](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1956) | 7 | 吉林长春 · 第一批「解放」载重车 ／ 京都 · 只在夏天出发的纳凉巴士 |
| [1957](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1957) | 7 | 武汉 · 火车和汽车共用一座桥 ／ 东京 · 动物园里悬着一列车 |
| [1958](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1958) | 7 | 北京 · 北京电视台开播 ／ 京都 · 从市区乘巴士上比叡山 |
| [1959](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1959) | 7 | 黑龙江大庆 · 勘探队找到一片油田 ／ 东海道 · 修学旅行也有了专列 |
| [1960](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1960) | 7 | 辽宁鞍山 · 钢厂的管理办法上了报告 ／ 东京 · 地铁开上另一家公司的线路 |
| [1961](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1961) | 7 | 广州 · 农村公社的六十条规则 ／ 大阪 · 环状线开了，还要等三年才能绕行 |
| [1962](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1962) | 7 | 农村人民公社 · 村里的账算到哪一级？ ／ 京都 · 五条深夜巴士线 |
| [1963](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1963) | 7 | 中国与阿尔及利亚 · 赴非洲的第一支医疗队 ／ 东京、所泽 · 一列车连起十节车厢 |
| [1964](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1964) | 7 | 山西昔阳 · 一个生产大队登上全国报纸 ／ 东京、新大阪 · 第一段新干线开通 |
| [1965](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1965) | 7 | 河南林县 · 红旗渠的水来了 ／ 日本 · 绿色窗口背后的计算机 |
| [1966](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1966) | 7 | 河北邢台 · 相隔两周的两场地震 ／ 浦贺 · 程序开始参与调度 |
| [1967](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1967) | 7 | 北京 · 为东非的一条铁路签约 ／ 新大阪、博多 · 卧铺特急名叫月光 |
| [1968](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1968) | 12 | 南京 · 汽车和火车都能过江 ／ 京都 · 巴士上装了投币箱 |
| [1969](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1969) | 7 | 北京 · 第一条城市地铁建成 ／ 京都 · 无轨电车谢幕，第二天巴士接班 |
| [1970](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1970) | 8 | 英国 · 同一份工作，两种薪酬 ／ 长江葛洲坝 · 一项历时十八年的水利工程 |
| [1971](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1971) | 7 | 联合国大会 · 中国在联合国的代表席位 ／ 札幌 · 地下列车用上橡胶轮胎 |
| [1972](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1972) | 8 | 美国 · 学校拿的是谁的经费？ ／ 上海 · 上海公报发表 |
| [1973](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1973) | 7 | 中国稻作区 · 把杂交优势带进稻田 ／ 京都 · 导盲犬也能上车了 |
| [1974](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1974) | 8 | 华盛顿 · 申请贷款，婚姻能否成为理由？ ／ 中国海军 · 「长征一号」入列 |
| [1975](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1975) | 7 | 中国航天 · 卫星升空后，还要回来 ／ 冈山、博多 · 新干线的西端到了博多 |
| [1976](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1976) | 7 | 河北唐山与丰南 · 七月的唐山大地震 ／ 京都 · 一本回数票能坐几家车 |
| [1977](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1977) | 7 | 全国考场 · 恢复高考的冬天 ／ 宫崎 · 试验列车离开轨面 |
| [1978](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1978) | 7 | 西北、华北与东北 · 三片地区，一项造林工程 ／ 京都 · 市电最后一天 |
| [1979](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1979) | 7 | 广东蛇口 · 对外开放的工业区落在蛇口 ／ 京都 · 一张定期票往返学校 |
| [1980](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1980) | 7 | 北京 · 一封有关生育的公开信 ／ 京都 · 地铁车厢先到了 |
| [1981](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1981) | 7 | 日本大阪 · 中国女排的第一个世界冠军 ／ 京都 · 第一程地铁要多少钱 |
| [1982](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1982) | 7 | 中国农村 · 包产到户得到确认 ／ 大宫 · 同一个起点，两条新干线 |
| [1983](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1983) | 7 | 湖南长沙 · 「银河」计算机通过鉴定 ／ 京都 · 一日券跨过三套线路 |
| [1984](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1984) | 7 | 大连至北海 · 十四个港口城市扩大开放 ／ 岩手 · 三陆铁路开业 |
| [1985](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1985) | 7 | 中国农村 · 农产品可以按合同收购 ／ 上野、大宫 · 去东北和新潟可以从上野上车 |
| [1986](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1986) | 7 | 中国内地 · 从一颗卫星到一张通信网 ／ 京都 · 地面开快车，地下找遗迹 |
| [1987](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1987) | 7 | 香港 · 经香港回乡探亲 ／ 日本 · 国铁分拆，七家JR诞生 |
| [1988](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1988) | 7 | 全国城镇 · 单位分房开始走向转变 ／ 津轻海峡、濑户内海 · 一条隧道，一座大桥 |
| [1989](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1989) | 13 | 北京 · 社区里的居委会有了组织法 ／ 日本 · 普通铁路线上跑出时速130公里 |
| [1990](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1990) | 7 | 辽宁沈阳与大连 · 沈阳到大连的高速公路通了 ／ 大阪 · 直线电机开进地铁 |
| [1991](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1991) | 7 | 浙江秦山 · 核电站把电送入电网 ／ 京都 · 驾驶席上的女性 |
| [1992](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1992) | 7 | 武昌、深圳、珠海与上海 · 一路向南谈市场 ／ 福岛、山形 · 新干线也走既有铁路 |
| [1993](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1993) | 7 | 全国高校 · 「211」三个数字从哪里来？ ／ 京都 · 从北山继续向北 |
| [1994](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1994) | 7 | 北京 · 劳动法表决通过 ／ 大阪 · 机场开航前，列车先到了 |
| [1995](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1995) | 8 | 北京 · 一份写给未来的行动纲领 ／ 京都 · 元旦开卖的巴士日票 |
| [1996](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1996) | 7 | 北京 · 四天的全国卫生工作会议 ／ 日本关西 · 几家私铁共用一张卡 |
| [1997](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1997) | 7 | 香港 · 跨过午夜的交接仪式 ／ 京都 · 上巴士少了一道台阶 |
| [1998](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1998) | 7 | 全国城镇 · 城镇职工的医疗保险 ／ 京都 · 地铁时刻表上了网 |
| [1999](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=1999) | 8 | 卢旺达 · 配偶去世后，谁能继承？ ／ 澳门 · 澳门的十二月二十日 |
| [2000](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2000) | 7 | 贵州 · 三个水电工程同一天开工 ／ 京都 · 一日券少付两百日元 |
| [2001](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2001) | 13 | 格尔木与拉萨 · 青藏铁路两地同时开工 ／ 京都 · 给巴士优先通行的路段 |
| [2002](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2002) | 7 | 江苏、山东与北京 · 从动工到通水要多久？ ／ 京都 · 车快到了，邮箱里有提醒 |
| [2003](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2003) | 7 | 酒泉 · 神舟五号载人往返 ／ 那霸 · 从机场坐单轨去首里 |
| [2004](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2004) | 7 | 挪威新奥尔松 · 北极圈里的黄河站 ／ 京都 · 两条巴士线凭票换乘 |
| [2005](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2005) | 7 | 中国农村 · 农业税的最后几天 ／ 京都 · 六百多处站牌添了二维码 |
| [2006](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2006) | 7 | 中国城乡 · 进城务工的人能得到哪些服务？ ／ 京都 · 深夜只下不上的车站 |
| [2007](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2007) | 7 | 全国城镇 · 居民医保开始试点 ／ 京都 · 出门前先查怎么换车 |
| [2008](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2008) | 7 | 北京与天津 · 北京与天津之间开通城际高铁 ／ 京都 · 暑假带两个孩子搭车 |
| [2009](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2009) | 7 | 中国农村 · 农村居民养老保险试点 ／ 京都 · 祇园多了一班夜巴士 |
| [2010](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2010) | 7 | 上海 · 在上海看世界 ／ 京都 · 从车厢里的广告到站牌上的广告 |
| [2011](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2011) | 7 | 利比亚 · 三万多人分批撤离 ／ 京都 · 地铁三十岁，添了一个新面孔 |
| [2012](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2012) | 8 | 肯尼亚 · 一块地的登记簿里写谁？ ／ 西太平洋 · 到海面下七千米去 |
| [2013](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2013) | 9 | 肯尼亚 · 房子交给谁来管理？ ／ 纽约 · 十六岁生日的发言 |
| [2014](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2014) | 7 | 上海与香港 · 沪港通开始交易 ／ 岩手 · 三陆铁路全线复驶 |
| [2015](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2015) | 7 | 北京 · 屠呦呦获得诺贝尔奖 ／ 长野、金泽 · 北陆新干线延伸到金泽 |
| [2016](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2016) | 13 | 地球轨道 · 在太空生活三十天 ／ 青森、北海道 · 新干线驶入北海道 |
| [2017](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2017) | 7 | 中国高铁网 · 今天命名，明天开行 ／ 日光 · 去温泉还能坐上蒸汽列车 |
| [2018](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2018) | 7 | 广东珠海 · 连接三座城市的跨海桥 ／ 日本关东 · 把蒸汽机车修到能载客 |
| [2019](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2019) | 7 | 中国内地 · 四家运营商领到 5G 牌照 ／ 日本关东 · 相铁和JR接通了 |
| [2020](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2020) | 13 | 中国 · 把一辆车送往另一个星球 ／ 东京 · 直通地铁的列车有了指定席 |
| [2021](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2021) | 7 | 地球轨道 · 天和核心舱迎来首批住客 ／ 日本 · 车站无障碍改造如何筹钱 |
| [2022](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2022) | 8 | 塞拉利昂 · 习惯法下的土地属于谁？ ／ 海南文昌 · 问天实验舱升空 |
| [2023](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2023) | 13 | 香港 · 高铁通车前，司机先练车 ／ 日本关东 · 定期票也分高峰和错峰 |
| [2024](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2024) | 7 | 内蒙古四子王旗 · 从月球背面到草原 ／ 金泽、敦贺 · 北陆新干线又向前一段 |
| [2025](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2025) | 8 | 大阪 · 半年长的临时城市落幕 ／ 联合国 · 三十年后重看女童入学 |
| [2026](https://mingtat.github.io/tiny-lab/?v=20261231-3#history-window?year=2026) | 8 | 香港 · 从沙田走进一幅画 ／ 东京 · 车站旁长出一座新城 |

## 复查与补充

运行 `node --test tests/*.cjs`。测试核对年份连续性、每年的观察范围、标题、出处对应、指标长度和缺失值。外部网页可能迁移，自动测试不判断史料真伪或链接未来可用性。补充事件时请把新条目加在该年数组末尾，避免移动既有链接中的记录位置，并同步年表计数。
