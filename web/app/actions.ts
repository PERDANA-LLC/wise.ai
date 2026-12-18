"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkPassword, currentUser, endSession, hashPassword, startSession } from "@/lib/auth";
import { createUser, findLogin, saveProgress, setTrack } from "@/lib/db";
import { getLesson } from "@/lib/lessons";

export type FormState = { error?: string };

export async function signup(_prev: FormState, form: FormData): Promise<FormState> {
  const name = String(form.get("name") || "").trim();
  const email = String(form.get("email") || "").trim().toLowerCase();
  const password = String(form.get("password") || "");
  const track = String(form.get("track") || "") || null;
  if (!name || !email.includes("@")) return { error: "Please enter your name and a real email address." };
  if (password.length < 8) return { error: "Your password needs at least 8 characters." };
  if (await findLogin(email)) return { error: "That email already has an account. Please log in." };
  const id = await createUser(email, name, hashPassword(password), track);
  await startSession(id);
  redirect("/dashboard");
}

export async function login(_prev: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") || "").trim().toLowerCase();
  const password = String(form.get("password") || "");
  const row = await findLogin(email);
  if (!row || !checkPassword(password, row.password_hash)) return { error: "That email and password do not match." };
  await startSession(Number(row.id));
  redirect("/dashboard");
}

export async function logout() {
  await endSession();
  redirect("/");
}

export async function chooseTrack(form: FormData) {
  const user = await currentUser();
  if (!user) redirect("/login");
  const track = String(form.get("track") || "");
  if (!["A", "B", "C", "D"].includes(track)) return;
  await setTrack(user.id, track);
  revalidatePath("/dashboard");
}

export async function finishQuiz(lessonId: number, score: number) {
  const user = await currentUser();
  if (!user) return { saved: false };
  const lesson = getLesson(lessonId);
  if (!lesson || lesson.quiz.length === 0) return { saved: false };
  const total = lesson.quiz.length;
  await saveProgress(user.id, lessonId, Math.max(0, Math.min(score, total)), total);
  revalidatePath("/dashboard");
  return { saved: true };
}
