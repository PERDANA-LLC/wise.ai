import Link from "next/link";
import { trackById } from "@/lib/curriculum";
import { levelText, type Lesson } from "@/lib/lessons";

export function TrackChips({ lesson }: { lesson: Lesson }) {
  return (
    <span>
      {lesson.trackIds.length === 0 ? (
        <span className="chip" style={{ "--c": "#138a8a" } as React.CSSProperties}>All tracks</span>
      ) : (
        lesson.trackIds.map((id) => {
          const t = trackById(id)!;
          return <span key={id} className="chip" style={{ "--c": t.color } as React.CSSProperties}>{t.id} · {t.name}</span>;
        })
      )}
      <span className="chip" style={{ "--c": "#5b4bd6" } as React.CSSProperties}>{levelText(lesson)}</span>
      {lesson.time && <span className="chip" style={{ "--c": "#777" } as React.CSSProperties}>{lesson.time}</span>}
    </span>
  );
}

export function LessonCard({ lesson, done, score }: { lesson: Lesson; done?: boolean; score?: string }) {
  return (
    <Link href={`/lessons/${lesson.id}`} className="card lessonrow">
      <span className={`num ${done ? "done" : ""}`}>{done ? "✓" : lesson.id}</span>
      <span style={{ flex: 1 }}>
        <b>Lesson {lesson.id}: {lesson.title}</b>
        <br />
        <TrackChips lesson={lesson} />
      </span>
      {score && <span className="muted">{score}</span>}
    </Link>
  );
}
