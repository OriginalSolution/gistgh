import { z } from "zod";

export const generationSchema = z.enum(["alpha", "z", "millennial", "x", "boomer"]);
export const modeSchema = z.enum(["light", "dark"]);
export const countrySchema = z.enum(["gh", "ng", "ke", "za"]);
export const topicSchema = z.enum([
  "politics",
  "business",
  "sports",
  "entertainment",
  "tech",
  "world",
  "health",
  "education",
  "lifestyle",
  "gossip",
  "national",
]);

export const signupSchema = z
  .object({
    name: z.string().trim().min(2, "Tell us your name.").max(80),
    email: z.string().trim().max(120).optional().or(z.literal("")),
    phone: z.string().trim().max(24).optional().or(z.literal("")),
    password: z.string().min(8, "Use at least 8 characters.").max(100),
    birthYear: z.number().int().min(1920).max(2100).nullable().optional(),
    generation: generationSchema,
  })
  .superRefine((value, context) => {
    const email = value.email?.trim() ?? "";
    const phone = normalizePhone(value.phone ?? "");
    if (!email && phone.length < 8) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Add an email address or a phone number.",
        path: ["email"],
      });
    }
    if (email && !z.string().email().safeParse(email).success) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "That email doesn't look right.",
        path: ["email"],
      });
    }
  });

export const loginSchema = z.object({
  identifier: z.string().trim().min(3, "Enter the email or phone on the account."),
  password: z.string().min(1, "Enter your password."),
});

export const prefsSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  generation: generationSchema.optional(),
  mode: modeSchema.optional(),
  country: countrySchema.optional(),
  birthYear: z.number().int().min(1920).max(2100).nullable().optional(),
  topics: z.record(topicSchema, z.number().int().min(0).max(3)).optional(),
  follows: z.array(z.string()).optional(),
  onboarded: z.boolean().optional(),
});

export function normalizePhone(input: string) {
  return input.replace(/[^\d+]/g, "");
}

export function normalizeEmail(input: string | undefined) {
  const value = input?.trim().toLowerCase() ?? "";
  return value || null;
}

export async function readJson(request: Request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
