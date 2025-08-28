"use server";

import { auth } from "@/lib/auth";
import { APIError } from "better-auth/api";

export const signUp = async (formData: FormData) => {
  try {
    await auth.api.signUpEmail({
      body: {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      },
    });
    return { success: true };
  } catch (error) {
    if (error instanceof APIError) {
      console.log("API Error", error.message);
    }
  }
};

export const signIn = async (formData: FormData) => {
  try {
    await auth.api.signInEmail({
      body: {
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      },
    });
    return { success: true };
  } catch (error) {
    if (error instanceof APIError) {
      console.log("API Error", error.message);
    }
  }
};
