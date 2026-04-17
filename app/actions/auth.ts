// app/actions/auth.ts
"use server";

import { signIn } from "@/auth";
import { redirect } from "next/navigation";

export async function loginAction(email: string, password: string) {
  try {
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (!result || result.error) {
      return { error: "Invalid email or password." };
    }

    return { success: true };
  } catch (error) {
    console.error("Login error:", error);
    return { error: "An error occurred during login." };
  }
}
