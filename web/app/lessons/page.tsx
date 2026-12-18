import { getLessons } from "@/lib/lessons";
import { LessonCard } from "@/components/LessonCard";
import { currentUser } from "@/lib/auth";
import { getProgress } from "@/lib/db";

export default async function Lessons() {
  const user = await currentUser();
  const progress = new Map(user ? (await getProgress(user.id)).map((p) => [p.lesson_id, p]) : []);
  return (
    <div className="wrap">
      <h1>Lessons</h1>
      <p className="muted">Every lesson comes from Thomas's own webinars and talks.</p>
      <div className="grid">
        {getLessons().map((l) => {
          const p = progress.get(l.id);
          return <LessonCard key={l.id} lesson={l} done={!!p} score={p ? `Quiz ${p.best_score}/${p.total}` : undefined} />;
        })}
      </div>
    </div>
  );
}
