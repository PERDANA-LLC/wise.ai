import Link from "next/link";
import { notFound } from "next/navigation";
import { ladder, trackById, tracks } from "@/lib/curriculum";
import { belongs, getLessons } from "@/lib/lessons";
import { LessonCard } from "@/components/LessonCard";

export default async function TrackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = trackById(id);
  if (!t) notFound();
  const ready = getLessons().filter((l) => belongs(l, t.id));
  return (
    <div className="wrap">
      <div className="tabs">
        {tracks.map((x) => <Link key={x.id} href={`/tracks/${x.id}`} className={x.id === t.id ? "on" : ""}>{x.icon} {x.name}</Link>)}
      </div>
      <h1>{t.icon} Track {t.id}. {t.name}</h1>
      <p className="muted">{t.size}</p>
      <div className="card">
        <p><b>Who:</b> {t.who}</p>
        <p><b>What they want:</b> {t.wants}</p>
        <p><b>Reading level:</b> {t.readingLevel}</p>
        <p style={{ margin: 0 }}><b>Device:</b> {t.device}</p>
      </div>
      {t.rules.length > 0 && (
        <><h2>Ground rules</h2><ul>{t.rules.map((r) => <li key={r}>{r}</li>)}</ul></>
      )}
      <h2>Lessons ready now</h2>
      {ready.length === 0 && <p className="muted">No finished lessons for this track yet.</p>}
      <div className="grid">{ready.map((l) => <LessonCard key={l.id} lesson={l} />)}</div>
      <h2>The plan, level by level</h2>
      <div className="grid">
        {t.units.map((u, i) => (
          <div key={i} className="card lessonrow">
            <span className="num" style={{ background: `color-mix(in srgb, ${t.color} 20%, transparent)` }}>{i}</span>
            <span><b>{ladder[i].name}</b><br /><span className="muted">{u}</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}
