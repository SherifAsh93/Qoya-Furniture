"use server";

import { z } from "zod";
import prisma from "@/lib/prisma";

const schema = z.object({
  name:     z.string().min(2, "Name must be at least 2 characters"),
  phone:    z.string().min(7, "Please enter a valid phone number"),
  email:    z.string().email("Invalid email").optional().or(z.literal("")),
  interest: z.string().optional(),
  message:  z.string().min(5, "Message must be at least 5 characters"),
});

export type InquiryState = {
  success: boolean;
  error?: string;
} | null;

export async function submitInquiry(
  _prev: InquiryState,
  formData: FormData
): Promise<InquiryState> {
  const raw = {
    name:     formData.get("name"),
    phone:    formData.get("phone"),
    email:    formData.get("email") || undefined,
    interest: formData.get("interest") || undefined,
    message:  formData.get("message"),
  };

  const result = schema.safeParse(raw);
  if (!result.success) {
    return { success: false, error: result.error.errors[0].message };
  }

  try {
    await prisma.inquiry.create({ data: result.data });
    return { success: true };
  } catch {
    return { success: false, error: "Something went wrong. Please try again." };
  }
}
