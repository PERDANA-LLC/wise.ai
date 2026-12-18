import Link from "next/link";
import { ladder } from "@/lib/curriculum";
import { covers, getLessons } from "@/lib/lessons";
import { currentUser } from "@/lib/auth";
import { getProgress } from "@/lib/db";

export default async function Ladder() {
  const lessons = getLessons();
  const user = await currentUser();
  const done = new Set(user ? (await getProgress(user.id)).map((p) => p.lesson_id) : []);
  const level = Math.max(0, ...lessons.filter((l) => done.has(l.id)).map((l) => l.levelHigh));
  return (
    <div className="wrap ladder">
      <h1>The Level 0-6 ladder</h1>
      <p className="muted">The same ladder in every track. Finish lessons to climb. A certificate at each level (coming soon).</p>
      <div className="grid">
        {[...ladder].reverse().map((lv) => {
          const ls = lessons.filter((l) => covers(l, lv.id));
          return (
            <div key={lv.id} className="card step" style={{ marginLeft: lv.id * 12 }}>
              <span className={`lv ${user && lv.id <= level ? "on" : ""}`}>{lv.id}</span>
              <span>
                <b style={{ fontSize: 19 }}>{lv.name}</b><br /><span className="muted">{lv.summary}</span><br />
                {ls.length === 0 ? <span className="muted">No lessons yet</span> :
                  ls.map((l) => <Link key={l.id} href={`/lessons/${l.id}`} className="chip">{done.has(l.id) ? "✓ " : ""}Lesson {l.id}</Link>)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
