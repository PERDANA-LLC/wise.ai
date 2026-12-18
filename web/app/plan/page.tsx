import { getLessonPlanHtml } from "@/lib/lessons";

export default function Plan() {
  return <div className="wrap prose" dangerouslySetInnerHTML={{ __html: getLessonPlanHtml() }} />;
}
