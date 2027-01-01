# Tiny Lab · 时间观测室

一些小实验。

我经常会突然想到一个很小的东西，但它又不值得单独开一个完整项目。  
所以先放在这里。

[**打开 Tiny Lab**](https://mingtat.github.io/tiny-lab/?v=3.0#history-window)　·　[实验说明与计算方法](docs/README.md)

[![1895 年，北京的会试与京都的电车。进入历史之窗。](assets/history-window.jpg)](https://mingtat.github.io/tiny-lab/?v=3.0#history-window?year=1895)

[1895](https://mingtat.github.io/tiny-lab/?v=3.0#history-window?year=1895) · [1940](https://mingtat.github.io/tiny-lab/?v=3.0#history-window?year=1940) · [女性与财产](https://mingtat.github.io/tiny-lab/?v=3.0#history-window?year=1922&topic=女性·财产) · [2026](https://mingtat.github.io/tiny-lab/?v=3.0#history-window?year=2026) · [完整年表和来源](docs/HISTORY.md)

132 年，每年可以从八个问题进入。1,715 条纪事和 1,451 个统计视角分开列出。想沿着某一个人的生活读，可以从 1895 年的一扇窗开始。

- [如果生在 1895 年的上海](https://mingtat.github.io/tiny-lab/?v=3.0#history-window?year=1895&voyage=solo)，六岁时能去哪儿上学？等到十八岁，学校变了吗？
- [让三个人在不同地方长大](https://mingtat.github.io/tiny-lab/?v=3.0#history-window?year=1895&voyage=three)，拖到同一年，各自有哪些选择？
- [1901 年与 2001 年的自行车](https://mingtat.github.io/tiny-lab/?v=3.0#history-window?year=1901&goods=bike)，各要工作几个小时？也可以把当年的价签和工资带进第五个实验。

| 实验 | 可以先试这一件事 |
| --- | --- |
| [01　历史之窗 · History Window](https://mingtat.github.io/tiny-lab/?v=3.0#history-window) | 从 1895 到 2026，选一个年份，读一件事。再点「与此同时」，看另一个地方的人正在经历什么。 |
| [02　人生交换 · The Life Exchange](https://mingtat.github.io/tiny-lab/?v=3.0#life-exchange) | 转行空窗四个月，哪个月能追上？试试 60 个月现金流、升职和自由时间权重，再把预测留给一年后的自己。 |
| [03　隐形阶梯 · The Invisible Ladder](https://mingtat.github.io/tiny-lab/?v=3.0#invisible-ladder) | 从接班、裁员等八个故事里选一个，先记下直觉。五个身份，十条线索，哪一条让你改了主意？ |
| [04　写给未来 · Future Self](https://mingtat.github.io/tiny-lab/?v=3.0#future-self) | 给 30 天、100 天、1 年、5 年或 10 年后的自己留信。到期后重读，回答四个问题，把每次回望串成时间轴。 |
| [05　时间价签 · The Price of Everything](https://mingtat.github.io/tiny-lab/?v=3.0#price) | 一台标价 10,000 的手机，在五种时薪下各值几个周末？再把自己的税费、固定开支、通勤与准备时间算进去。 |
| [06　视角机器 · Angle Machine](https://mingtat.github.io/tiny-lab/?v=3.0#angle-machine) | 把同一个问题换五种问法。 |
| [07　随机规则 · Random Rule](https://mingtat.github.io/tiny-lab/?v=3.0#random-rule) | 给今天抽一条小规则。 |

计算器里的例子和隐形阶梯的故事都是虚构的。其他实验的输入随页面切换清空，写给未来的信件和回望只在当前浏览器以明文保存。它们可被同源网页或有本机访问权限的人读取，请勿写入敏感信息。开信依靠设备时钟。可导出不含正文的日历提醒，导入个人日历后才会提醒。信箱没有云同步，建议换设备前导出口令加密备份，单独保管口令。

## 本地运行

七个实验都在 [docs](docs/) 中。在仓库根目录运行以下命令，再打开 [127.0.0.1:8091](http://127.0.0.1:8091/)。为了让信箱一直可用，请固定使用同一浏览器、地址和端口。

```sh
node --test tests/*.cjs
python3 -m http.server 8091 --bind 127.0.0.1 --directory docs
```

## 最初的四个实验

[2026 年 9 月的版本](https://github.com/MingTAT/tiny-lab/tree/7bf28f54795ec7159a19dda67299631e6ce3dde7) 依次加入了基本框架、History Window 和「与此同时」。原来的 Next.js 代码还在 [app](app/) 和 [lib](lib/)。需要重看旧版时，在仓库根目录运行 `npm ci`，再运行 `npm run dev`。
