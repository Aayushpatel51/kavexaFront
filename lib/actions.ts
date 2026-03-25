"use server";
import type { AddWaitlistResult, Waitlist } from "./types";
import { prisma } from "@/lib/db";

export async function addWaitlist(email: string): Promise<AddWaitlistResult> {
  try {
    const data: Waitlist = {      
      email,
    };
    return await prisma.user.create({
        data,
      });
    return { success: true, data };
  } catch {
    return { success: false, error: "Failed to add to waitlist" };
  }
}


export async function authenticate(
    prevState: { error?: string; success?: boolean } | undefined,
    formData: FormData
  ) {
    const email = formData.get('email')?.toString().toLowerCase().trim();
  
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: 'Invalid email address' };
    }
  
    const result = await addWaitlist(email);
  
    if (!result?.success) {
      return { error: result?.error };
    }
  
    return { success: true };
  }