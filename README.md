# Tiny Lab

A tiny playground for daily experiments.

这个项目的规则只有一个：

> 每天只增加一个足够小、但有一点意思的东西。

## 为什么做它

我不想每次有一个小想法，都重新建立一个完整项目。

Tiny Lab 是一个容器。

每一个想法只是一个独立的 `lab`。

今天可以是一个决策小工具。
明天可以是一个历史随机窗口。
后天可以是一个文字实验。
再后天可以接 API、AI、数据库。

重点不是一次做大，而是让 GitHub 上每天留下一个真正可运行的变化。

## Run

```bash
npm install
npm run dev
```

打开：

```text
http://localhost:3000
```

## 目录

```text
app/
  page.tsx
  lab/
    [slug]/
      page.tsx
      runner.tsx

lib/
  labs.ts
```

新增实验通常只需要两步：

1. 在 `lib/labs.ts` 增加一个 lab
2. 在 `runner.tsx` 增加对应逻辑

## Day 001

当前包含三个极小实验：

- Angle Machine
- Future Self
- Random Rule

## Daily rule

每次 commit 尽量只完成一个明确变化。

例如：

```bash
git add .
git commit -m "feat: add history window experiment"
git push
```

## 接下来可以做

- Day 002 — History Window
- Day 003 — Decision Prism
- Day 004 — Prediction Log
- Day 005 — Reading Fragment
- Day 006 — Coincidence Tracker
- Day 007 — Personal Timeline

不要一次全部做完。

Tiny Lab 的意义，就是让它一天长一点。
