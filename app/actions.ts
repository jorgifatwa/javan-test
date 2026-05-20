"use server";

import { redirect } from "next/navigation";
import {
  createSession,
  deleteSession,
  validateCredentials,
} from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const user = validateCredentials(email, password);

  if (!user) {
    redirect("/?error=invalid");
  }

  await createSession(user);
  redirect("/dashboard");
}

export async function logoutAction() {
  await deleteSession();
  redirect("/");
}
