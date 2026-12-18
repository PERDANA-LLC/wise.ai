import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";
import { currentUser } from "@/lib/auth";
import { logout } from "./actions";

export const metadata: Metadata = {
  title: "Wise AI",
  description: "Learn to use AI safely and well. Four tracks: Personal, GED level, Small Business and Christian.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <html lang="en">
      <body>
        <header className="top">
          <div className="wrap row">
            <Link href="/" className="brand">Wise <span>AI</span></Link>
            <nav>
              <Link href="/tracks/A">Tracks</Link>
              <Link href="/ladder">Levels</Link>
              <Link href="/lessons">Lessons</Link>
              <Link href="/pricing">Pricing</Link>
              {user ? (
                <>
                  <Link href="/dashboard" className="btn small">My dashboard</Link>
                  <form action={logout}><button className="link">Log out</button></form>
                </>
              ) : (
                <>
                  <Link href="/login">Log in</Link>
                  <Link href="/signup" className="btn small">Start free</Link>
                </>
              )}
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="foot">
          <div className="wrap">
            Wise AI · Judgment first, then real tasks. ·{" "}
            <em>“Prove all things; hold fast that which is good.”</em> 1 Thessalonians 5:21 (KJV)
          </div>
        </footer>
      </body>
    </html>
  );
}
