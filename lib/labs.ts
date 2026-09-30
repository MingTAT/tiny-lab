export type Lab = {
  slug: string;
  title: string;
  description: string;
};

export const labs: Lab[] = [
  {
    slug: "angle-machine",
    title: "Angle Machine",
    description: "把一句话拆成几个完全不同的观察角度。"
  },
  {
    slug: "future-self",
    title: "Future Self",
    description: "让未来的你给今天留一句很短的评论。"
  },
  {
    slug: "random-rule",
    title: "Random Rule",
    description: "生成一个今天可以故意遵守的奇怪规则。"
  },
  {
    slug: "history-window",
    title: "History Window",
    description: "输入一个年份，同时打开几个地区的历史窗口。"
  }
];