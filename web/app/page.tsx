import Link from "next/link";
import { tracks, ladder } from "@/lib/curriculum";
import { belongs, getLessons } from "@/lib/lessons";

export default function Home() {
  const lessons = getLessons();
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Learn to use AI safely and well.</h1>
        <p className="muted">
          Wise AI teaches judgment first (what AI is, what it gets wrong, how to check it, how to stay safe), then real
          tasks for your own life. Plain words. Short lessons. One engine, four doors.
        </p>
        <p><Link href="/signup" className="btn">Start free</Link> <Link href="/lessons" className="btn ghost">See the lessons</Link></p>
        <div className="verse">
          “And the LORD answered me, and said, Write the vision, and make it plain upon tables, that he may run that
          readeth it.” <span className="muted">Habakkuk 2:2 (KJV)</span>
        </div>
      </section>

      <h2>Choose your track</h2>
      <div className="grid g2">
        {tracks.map((t) => (
          <Link key={t.id} href={`/tracks/${t.id}`} className="card">
            <div className="row"><b style={{ fontSize: 20 }}>{t.icon} Track {t.id}. {t.name}</b>
              <span className="muted">{lessons.filter((l) => belongs(l, t.id)).length} ready</span></div>
            <p className="muted" style={{ margin: "8px 0 0" }}>{t.who}</p>
          </Link>
        ))}
      </div>

      <h2>How every lesson works</h2>
      <div className="grid g4">
        {[["👀 See it", "A real example of AI doing the task, good and bad."],
          ["✍️ Try it", "Practice with Gemini, Google Docs and Google Drive."],
          ["✅ Check it", "A short quiz with the reason for each answer."],
          ["📁 Keep it", "Save your own result: a letter, a plan, a prompt card."]].map(([h, p]) => (
          <div key={h} className="card"><b>{h}</b><p className="muted" style={{ margin: "6px 0 0" }}>{p}</p></div>
        ))}
      </div>

      <h2>Climb the ladder: Levels 0 to 6</h2>
      <div className="grid g4">
        {ladder.map((l) => (
          <div key={l.id} className="card"><b>Level {l.id}</b><br />{l.name}</div>
        ))}
      </div>
    </div>
  );
}
