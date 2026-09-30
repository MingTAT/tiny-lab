import Link from "next/link";
import { notFound } from "next/navigation";
import { labs } from "@/lib/labs";
import LabRunner from "./runner";

export default async function LabPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lab = labs.find((item) => item.slug === slug);

  if (!lab) notFound();

  return (
    <main>
      <Link href="/" className="back">← Tiny Lab</Link>
      <div className="eyebrow">Experiment / {lab.slug}</div>
      <h1 style={{ fontSize: "clamp(38px, 7vw, 68px)" }}>{lab.title}</h1>
      <p className="intro">{lab.description}</p>

      <div className="lab">
        <LabRunner slug={lab.slug} />
      </div>
    </main>
  );
}
