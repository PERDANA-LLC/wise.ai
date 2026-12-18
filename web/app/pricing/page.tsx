import Link from "next/link";
import { plans } from "@/lib/curriculum";

export default function Pricing() {
  return (
    <div className="wrap">
      <h1>Plans</h1>
      <p className="banner">Beta: every lesson is open and free while we build. Paid plans are not on sale yet; these prices are suggestions to test.</p>
      <div className="grid g4" style={{ marginTop: 20 }}>
        {plans.map((p) => (
          <div key={p.id} className="card price">
            <b>{p.name}</b>
            <p style={{ margin: "4px 0" }}>{p.price}</p>
            <p className="muted" style={{ margin: "0 0 8px" }}>{p.note}</p>
            <ul style={{ paddingLeft: 18, margin: 0 }}>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 24 }}>Cancel anytime in one click, with a reminder before every renewal. <Link href="/signup">Start free</Link></p>
      <p className="muted">GED learners always learn free. Facilities, adult education programs and reentry nonprofits: site licenses for Track B are planned.</p>
    </div>
  );
}
