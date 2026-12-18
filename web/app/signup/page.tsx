import Link from "next/link";
import { AuthForm } from "../AuthForm";
import { signup } from "../actions";

export default function Signup() {
  return (
    <div className="wrap">
      <h1>Start learning free</h1>
      <p className="muted">One account for every track. No card needed.</p>
      <AuthForm mode="signup" action={signup} />
      <p>Already have an account? <Link href="/login">Log in</Link></p>
    </div>
  );
}
