# Tiny Lab

一些小实验。

我经常会突然想到一个很小的东西，但它又不值得单独开一个完整项目。  
所以先放在这里。

目前有：

- Angle Machine
- Future Self
- Random Rule
- History Window

## Run

```bash
npm install
npm run dev
```

然后打开：

```text
http://localhost:3000
```

## Structure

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

新的小实验目前主要加在：

```text
lib/labs.ts
app/lab/[slug]/runner.tsx
```

## History

### 001

Initial Tiny Lab framework.

### 002

Added History Window.

### 003

Added the "Meanwhile" view to History Window.