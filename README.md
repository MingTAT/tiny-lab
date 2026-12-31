# Tiny Lab

一些小实验。

我经常会突然想到一个很小的东西，但它又不值得单独开一个完整项目。  
所以先放在这里。

[**打开 Tiny Lab**](https://mingtat.github.io/tiny-lab/#history-window)

| 实验 | 可以试什么 |
| --- | --- |
| [历史之窗 · History Window](https://mingtat.github.io/tiny-lab/#history-window) | 从 1968 年开始，点「与此同时」，看看别的地方发生了什么。也可以沿一个主题往后读。 |
| [人生交换 · Life Exchange](https://mingtat.github.io/tiny-lab/#life-exchange) | 保持两份生活的条件不变，只改自己看重的东西。选择会变吗？ |
| [隐形阶梯 · Invisible Ladder](https://mingtat.github.io/tiny-lab/#invisible-ladder) | 同一家书店，同一班末班车，换五个位置做决定。 |
| [写给未来 · Future Self](https://mingtat.github.io/tiny-lab/#future-self) | 给 30 天到 10 年后的自己留一封信。 |
| [时间价签 · The Price of Everything](https://mingtat.github.io/tiny-lab/#price) | 算上通勤，这件东西要花掉几个小时？ |
| [视角机器 · Angle Machine](https://mingtat.github.io/tiny-lab/#angle-machine) | 把同一个问题换五种问法。 |
| [随机规则 · Random Rule](https://mingtat.github.io/tiny-lab/#random-rule) | 给今天抽一条小规则。 |

历史之窗目前收录 8 个年份、48 条记录，每条附有来源。没有收录的年份会显示空白提示。

信件只在当前浏览器以明文保存。开信靠设备时钟，没有提醒和云端同步。同一网站来源下的其他页面也可能读取这些数据。请勿存入秘密，换设备前记得导出备份。

## 本地运行

现在的七个实验在 [docs](docs/) 中。可以直接打开 `docs/index.html`，也可以在仓库根目录运行下面两条命令，先测试，再启动网页。

```sh
node --test tests/observatory.test.cjs
python3 -m http.server 8091 --bind 127.0.0.1 --directory docs
```

浏览器打开 [127.0.0.1:8091](http://127.0.0.1:8091/)。写信时请固定使用同一浏览器、地址和端口。[实验说明和计算方法](docs/README.md)

## 最初的四个实验

[2026 年 9 月的版本](https://github.com/MingTAT/tiny-lab/tree/7bf28f54795ec7159a19dda67299631e6ce3dde7) 依次加入了基本框架、History Window 和「与此同时」。原来的 Next.js 代码还在 [app](app/) 和 [lib](lib/)。需要重看旧版时，在仓库根目录运行 `npm ci`，再运行 `npm run dev`。
