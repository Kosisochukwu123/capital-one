"use server";

import { AuthError } from "next-auth";

import { signIn } from "@/lib/auth";
import { db } from "@/lib/db";
import { loginSchema } from "@/lib/validations/auth";

export async function loginAction(values: { email: string; password: string }) {
  // TEMPORARY BANK MAINTENANCE MODE
  if (process.env.NEXT_PUBLIC_BANK_MAINTENANCE_MODE === "true") {
    return {
      success: false,
      error:
        "Online banking is temporarily unavailable due to scheduled maintenance. Please try again later.",
    };
  }
  const parsed = loginSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid login information.",
    };
  }

  const email = parsed.data.email.toLowerCase();

  try {
    await signIn("credentials", {
      email,
      password: parsed.data.password,
      redirect: false,
    });

    const user = await db.user.findUnique({
      where: { email },
      select: {
        role: true,
        requiresPinSetup: true,
      },
    });

    if (!user) {
      return {
        success: false,
        error: "Unable to load your account.",
      };
    }

    let redirectTo = "/";

    if (user.role === "ADMIN" || user.role === "SUPER_ADMIN") {
      redirectTo = "/admin";
    } else if (user.requiresPinSetup) {
      redirectTo = "/setup/security";
    }

    return {
      success: true,
      redirectTo,
    };
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        success: false,
        error: "Incorrect email address or password.",
      };
    }

    console.error("Login error:", error);

    return {
      success: false,
      error: "Unable to sign in right now. Please try again.",
    };
  }
}
