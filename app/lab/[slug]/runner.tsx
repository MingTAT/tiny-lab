"use client";

import { useState } from "react";

const weirdRules = [
  "今天做决定前，先写下你真正不想做什么。",
  "今天遇到一个问题时，故意先找一个荒谬答案。",
  "今天所有待办，只允许保留三个。",
  "今天读到一个观点时，先替反方说一句话。",
  "今天不追求完成，只追求留下一个可继续的痕迹。"
];

function angleMachine(input: string) {
  if (!input.trim()) return "先写一句你最近在想的事情。";

  return [
    `事实角度：如果去掉情绪，只剩下哪些可以被观察的事实？`,
    `反方角度：一个完全不同意你的人会抓住什么？`,
    `时间角度：一年后的你还会认为这件事重要吗？`,
    `系统角度：这件事背后可能是哪一个结构在起作用？`,
    `荒诞角度：如果把问题夸张十倍，它会变成什么？`
  ].join("\n\n");
}

function futureSelf(input: string) {
  if (!input.trim()) return "写下你今天做的一件事。";
  return `来自 2031 年的你：\n\n“我不太记得你今天完成了多少，但我记得你开始把想法留下来了。”`;
}

export default function LabRunner({ slug }: { slug: string }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  function run() {
    if (slug === "angle-machine") {
      setResult(angleMachine(input));
      return;
    }

    if (slug === "future-self") {
      setResult(futureSelf(input));
      return;
    }

    if (slug === "random-rule") {
      const rule = weirdRules[Math.floor(Math.random() * weirdRules.length)];
      setResult(rule);
      return;
    }
  }

  return (
    <>
      {slug !== "random-rule" && (
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={
            slug === "angle-machine"
              ? "例如：我最近不知道应该把时间放在哪里。"
              : "例如：今天把一个很小的项目推到了 GitHub。"
          }
        />
      )}

      <button onClick={run}>
        {slug === "random-rule" ? "给我一个规则" : "运行实验"}
      </button>

      {result && (
        <div className="result" style={{ whiteSpace: "pre-wrap" }}>
          {result}
        </div>
      )}
    </>
  );
}
