"use client";

import { useState } from "react";

const weirdRules = [
  "今天做决定前，先写下你真正不想做什么。",
  "今天遇到一个问题时，故意先找一个荒谬答案。",
  "今天所有待办，只允许保留三个。",
  "今天读到一个观点时，先替反方说一句话。",
  "今天不追求完成，只追求留下一个可继续的痕迹。"
];

type HistoryMoment = {
  region: string;
  title: string;
  text: string;
};

type HistoryEntry = {
  moments: HistoryMoment[];
  meanwhile: string[];
};

const historyData: Record<string, HistoryEntry> = {
  "1914": {
    moments: [
      {
        region: "中国",
        title: "共和初期",
        text: "中华民国成立不久，政治秩序仍处于剧烈重组之中。袁世凯掌握中央权力，中国正在寻找新的国家形式。"
      },
      {
        region: "欧洲",
        title: "第一次世界大战爆发",
        text: "欧洲长期积累的民族主义、帝国竞争与军事联盟体系在这一年全面失控。"
      },
      {
        region: "日本",
        title: "大正时代",
        text: "日本已成为东亚主要工业与军事力量之一，并借欧洲战争扩大地区影响力。"
      },
      {
        region: "思想",
        title: "旧世界开始崩裂",
        text: "19世纪关于进步、理性和文明的乐观想象，开始面对工业化战争的巨大冲击。"
      }
    ],
    meanwhile: [
      "欧洲年轻人正被送往战壕。",
      "中国仍在尝试理解共和制度究竟意味着什么。",
      "日本正在把欧洲战争视为扩大东亚影响力的机会。",
      "而现代主义文学、艺术和思想，也开始回应一个正在破裂的旧世界。"
    ]
  },

  "1968": {
    moments: [
      {
        region: "中国",
        title: "文化大革命时期",
        text: "中国社会仍处在文化大革命的强烈政治与社会动荡中。"
      },
      {
        region: "美国",
        title: "战争、民权与抗议",
        text: "越南战争持续，马丁·路德·金遇刺，美国社会围绕战争、种族与代际价值观发生剧烈冲突。"
      },
      {
        region: "欧洲",
        title: "五月风暴",
        text: "法国爆发大规模学生与工人运动。巴黎街头成为反权威、反传统与新左翼思想的重要象征。"
      },
      {
        region: "科技",
        title: "人类逼近月球",
        text: "阿波罗计划快速推进。同一时期，计算机、航天与电子技术正在塑造之后几十年的世界。"
      },
      {
        region: "文化",
        title: "青年文化成为力量",
        text: "摇滚、反文化、性观念变化与新的艺术形式共同冲击传统社会结构。"
      }
    ],
    meanwhile: [
      "巴黎的学生正在街垒后与警察对峙。",
      "美国的年轻人一边听摇滚，一边面对越南战争和征兵。",
      "中国无数人的生活正在被另一套完全不同的政治秩序塑造。",
      "工程师们正在为阿波罗计划计算轨道。",
      "东京和大阪继续高速扩张，日本经济仍在快速增长。"
    ]
  },

  "1989": {
    moments: [
      {
        region: "中国",
        title: "剧烈的社会与政治时刻",
        text: "改革开放进入新的阶段，同时社会经历重大政治事件。"
      },
      {
        region: "欧洲",
        title: "柏林墙倒塌",
        text: "东欧社会主义体系快速变化，冷战时代的欧洲秩序开始瓦解。"
      },
      {
        region: "日本",
        title: "泡沫经济顶峰",
        text: "日本资产价格处于极高水平，东京成为全球金融与商业中心之一。"
      },
      {
        region: "科技",
        title: "互联网前夜",
        text: "Tim Berners-Lee提出万维网构想。一个之后将改变信息结构的系统开始出现。"
      }
    ],
    meanwhile: [
      "柏林人正在敲碎一堵曾经象征冷战的墙。",
      "东京的房地产和股票价格仍处于极高水平。",
      "中国正处在改革、社会期待与政治紧张交织的阶段。",
      "而在欧洲的一间研究机构里，万维网的构想开始出现。"
    ]
  },

  "2001": {
    moments: [
      {
        region: "中国",
        title: "加入 WTO",
        text: "中国加入世界贸易组织，进一步进入全球制造、贸易与资本体系。"
      },
      {
        region: "美国",
        title: "9·11",
        text: "恐怖袭击深刻改变美国的国家安全、外交政策以及之后二十年的国际政治。"
      },
      {
        region: "科技",
        title: "互联网重组",
        text: "互联网泡沫破裂后，科技产业开始重新洗牌。Google等公司逐渐建立新的信息基础设施。"
      },
      {
        region: "世界",
        title: "全球化高速运行",
        text: "供应链、跨国资本、互联网与贸易共同推动一个高度互联的全球体系形成。"
      }
    ],
    meanwhile: [
      "中国的工厂正在越来越深地进入全球供应链。",
      "美国机场和国家安全体系正在被重新设计。",
      "互联网公司刚刚经历泡沫破裂后的淘汰。",
      "全球化却仍在继续加速。"
    ]
  },

  "2020": {
    moments: [
      {
        region: "世界",
        title: "COVID-19",
        text: "全球疫情迅速改变公共卫生、边境、工作方式和社会生活。"
      },
      {
        region: "科技",
        title: "数字生活加速",
        text: "远程办公、视频会议、电商和线上娱乐在极短时间内成为基础设施。"
      },
      {
        region: "经济",
        title: "极端政策响应",
        text: "全球主要央行和政府采取大规模货币与财政刺激措施。"
      },
      {
        region: "社会",
        title: "线下世界突然暂停",
        text: "城市、学校、办公室和跨境旅行同时受到冲击，人们对空间、工作和连接方式的理解开始变化。"
      }
    ],
    meanwhile: [
      "有人第一次连续几个月没有走进办公室。",
      "有人在隔离期间第一次尝试视频会议。",
      "全球航班大面积停飞。",
      "而数字平台、电商和云服务却在极短时间里变成生活基础设施。"
    ]
  }
};

function angleMachine(input: string) {
  if (!input.trim()) return "先写一句你最近在想的事情。";

  return [
    "事实角度：如果去掉情绪，只剩下哪些可以被观察的事实？",
    "反方角度：一个完全不同意你的人会抓住什么？",
    "时间角度：一年后的你还会认为这件事重要吗？",
    "系统角度：这件事背后可能是哪一个结构在起作用？",
    "荒诞角度：如果把问题夸张十倍，它会变成什么？"
  ].join("\n\n");
}

function futureSelf(input: string) {
  if (!input.trim()) return "写下你今天做的一件事。";

  return `来自 2031 年的你：

“我不太记得你今天完成了多少，但我记得你开始把想法留下来了。”`;
}

function HistoryWindow() {
  const [year, setYear] = useState("1968");
  const [result, setResult] = useState<HistoryMoment[] | null>(null);
  const [meanwhile, setMeanwhile] = useState<string[] | null>(null);

  function openWindow() {
    const data = historyData[year];

    setMeanwhile(null);

    if (data) {
      setResult(data.moments);
    } else {
      setResult([
        {
          region: "空白年份",
          title: `${year} 还没有资料`,
          text: "这反而可以成为之后的一次 commit：为这个年份补上中国、世界、科技、艺术与思想的切片。"
        }
      ]);
    }
  }

  function randomYear() {
    const years = Object.keys(historyData);
    const random = years[Math.floor(Math.random() * years.length)];

    setYear(random);
    setResult(historyData[random].moments);
    setMeanwhile(null);
  }

  function showMeanwhile() {
    const data = historyData[year];

    if (!data) {
      setMeanwhile([
        "这个年份还没有时间切片。",
        "也许这正好可以成为你下一次补充的数据。"
      ]);
      return;
    }

    setMeanwhile(data.meanwhile);
  }

  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap"
        }}
      >
        <input
          value={year}
          onChange={(event) => setYear(event.target.value)}
          placeholder="例如 1968"
          style={{
            flex: 1,
            minWidth: "180px",
            border: "1px solid #333",
            borderRadius: "999px",
            background: "#0e0e0e",
            color: "#f4f1e8",
            padding: "12px 16px",
            outline: "none"
          }}
        />

        <button onClick={openWindow}>打开这一年</button>

        <button onClick={randomYear}>随机一年</button>
      </div>

      {result && (
        <>
          <div
            style={{
              display: "grid",
              gap: "12px",
              marginTop: "24px"
            }}
          >
            {result.map((moment, index) => (
              <div
                key={`${moment.region}-${index}`}
                style={{
                  border: "1px solid #303030",
                  borderRadius: "14px",
                  padding: "18px",
                  background: "#101010"
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    color: "#777",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase"
                  }}
                >
                  {moment.region}
                </div>

                <h3
                  style={{
                    margin: "8px 0 8px",
                    fontSize: "18px"
                  }}
                >
                  {moment.title}
                </h3>

                <p
                  style={{
                    margin: 0,
                    color: "#aaa69d",
                    lineHeight: 1.7
                  }}
                >
                  {moment.text}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={showMeanwhile}
            style={{
              marginTop: "20px"
            }}
          >
            与此同时…
          </button>
        </>
      )}

      {meanwhile && (
        <div
          style={{
            marginTop: "22px",
            borderTop: "1px solid #2d2d2d",
            paddingTop: "22px"
          }}
        >
          <div
            style={{
              fontSize: "12px",
              letterSpacing: "0.18em",
              color: "#777",
              textTransform: "uppercase",
              marginBottom: "14px"
            }}
          >
            Meanwhile
          </div>

          <div
            style={{
              display: "grid",
              gap: "10px"
            }}
          >
            {meanwhile.map((line, index) => (
              <div
                key={index}
                style={{
                  fontSize: "18px",
                  lineHeight: 1.7,
                  color: index === 0 ? "#f4f1e8" : "#aaa69d"
                }}
              >
                {index === 0 ? "→ " : "   "}
                {line}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default function LabRunner({ slug }: { slug: string }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  if (slug === "history-window") {
    return <HistoryWindow />;
  }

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
        <div
          className="result"
          style={{
            whiteSpace: "pre-wrap"
          }}
        >
          {result}
        </div>
      )}
    </>
  );
}