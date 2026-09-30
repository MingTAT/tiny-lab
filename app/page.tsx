import Link from "next/link";
import { labs } from "@/lib/labs";

export default function Home() {
  return (
    <main>
      <div className="eyebrow">Daily experiments / 001</div>
      <h1>Tiny Lab.</h1>
      <p className="intro">
        一个每天只加一点点的实验室。每个模块都应该足够小，
        小到你晚上突然想写点代码时，也能在一次 commit 里完成。
      </p>

      <section className="grid">
        {labs.map((lab, index) => (
          <Link className="card" href={`/lab/${lab.slug}`} key={lab.slug}>
            <div className="number">{String(index + 1).padStart(2, "0")}</div>
            <h2>{lab.title}</h2>
            <p>{lab.description}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
