// app/actions/index.ts
"use server";

import { signIn } from "@/auth";

export async function doSocialLogin(formData: FormData) {
  const action = formData.get("action");
  await signIn(action as string, { redirectTo: "/" });
}

export async function doCredentialLogin(formData: FormData) {
  try {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    
    // This will throw a redirect error if successful, which is expected behavior
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/",
    });
  } catch (error) {
    // We re-throw the error so Next.js handles the redirect correctly
    throw error;
  }
}