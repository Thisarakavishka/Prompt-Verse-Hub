"use server";

import { signIn, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth"; // Import AuthError
import { redirect } from "next/navigation";

export async function doSocialLogin(formData: FormData) {
  const action = formData.get("action");
  await signIn(action as string, { redirectTo: "/" });
}

export async function doCredentialLogin(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false, // We handle the redirect manually to catch errors
    });

    // If we get here, login was successful (NextAuth v5 behavior varies, but this is safe)
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Invalid email or password." };
        case "CallbackRouteError":
          return { error: "User not found or password incorrect." };
        default:
          return { error: "Something went wrong. Please try again." };
      }
    }
    // If it's a standard Error (like "User not found" from our auth.ts)
    if (error instanceof Error) {
      // Next.js Redirects are technically errors, we must let them pass
      if (error.message.includes("NEXT_REDIRECT")) {
        throw error;
      }
      return { error: error.message }; // Return the text "User not found..."
    }

    throw error;
  }

  // Manual redirect on success
  redirect("/");
}

export async function doRegister(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    throw new Error("Missing required fields");
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    // We can't return objects easily to a standard form action here without useFormState
    // For now, let's throw, or you can update Register page to handle errors like Login
    throw new Error("Email already in use");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: { name, email, password: hashedPassword },
  });

  await signIn("credentials", {
    email,
    password,
    redirectTo: "/",
  });
}

export async function doLogout() {
  await signOut({ redirectTo: "/" });
}
