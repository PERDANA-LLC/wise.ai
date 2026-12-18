import Link from "next/link";
import { AuthForm } from "../AuthForm";
import { login } from "../actions";

export default function Login() {
  return (
    <div className="wrap">
      <h1>Welcome back</h1>
      <p className="muted">Log in to keep your place and your quiz scores.</p>
      <AuthForm mode="login" action={login} />
      <p>New here? <Link href="/signup">Start free</Link></p>
    </div>
  );
}
