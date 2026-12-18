import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getProgress } from "@/lib/db";
import { ladder, trackById, tracks } from "@/lib/curriculum";
import { belongs, getLessons } from "@/lib/lessons";
import { LessonCard } from "@/components/LessonCard";
import { chooseTrack } from "../actions";

export default async function Dashboard() {
  const user = await requireUser();
  const lessons = getLessons();
  const progress = new Map((await getProgress(user.id)).map((p) => [p.lesson_id, p]));
  const done = lessons.filter((l) => progress.has(l.id));
  const level = Math.max(0, ...done.map((l) => l.levelHigh));
  const track = user.track ? trackById(user.track) : undefined;
  const mine = track ? lessons.filter((l) => belongs(l, track.id)) : lessons;
  const next = mine.find((l) => !progress.has(l.id));

  return (
    <div className="wrap">
      <h1>Hi, {user.name.split(" ")[0]}</h1>
      <p className="muted">{track ? <>Your track: {track.icon} <b>Track {track.id}. {track.name}</b></> : "Pick a track to see your lessons first."}</p>

      <div className="grid g3">
        <div className="card stat"><b>{done.length} of {lessons.length}</b><span className="muted">lessons finished</span></div>
        <div className="card stat"><b>Level {level}</b><span className="muted">{ladder[Math.min(level, 6)].name}</span></div>
        <div className="card stat"><b>{user.plan === "free" ? "Free" : user.plan}</b><span className="muted">plan · <Link href="/pricing">see plans</Link></span></div>
      </div>

      {next && (<><h2>Up next</h2><LessonCard lesson={next} /></>)}

      <h2>{track ? `Lessons for Track ${track.id}` : "All lessons"}</h2>
      <div className="grid">
        {mine.map((l) => {
          const p = progress.get(l.id);
          return <LessonCard key={l.id} lesson={l} done={!!p} score={p ? `Quiz ${p.best_score}/${p.total}` : undefined} />;
        })}
      </div>

      <h2>Change your track</h2>
      <form action={chooseTrack} className="row" style={{ justifyContent: "flex-start", maxWidth: 520 }}>
        <select name="track" defaultValue={user.track ?? "A"}>
          {tracks.map((t) => <option key={t.id} value={t.id}>{t.id}. {t.name}</option>)}
        </select>
        <button className="btn small">Save</button>
      </form>
    </div>
  );
}
