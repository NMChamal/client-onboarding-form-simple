import { z } from "zod";

export const onboardingSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(80, "Full name must be under 80 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Only letters, spaces, ' and - allowed"),
  email: z.string().email("Invalid email address"),
  companyName: z.string().min(2).max(100, "Company name too long"),
  services: z
    .array(z.enum(["UI/UX", "Branding", "Web Dev", "Mobile App"]))
    .min(1, "Select at least one service"),
  budgetUsd: z
    .union([z.string(), z.number()])
    .optional()
    .transform((val) => (val ? Number(val) : undefined))
    .refine(
      (val) =>
        val === undefined ||
        (Number.isInteger(val) && val >= 100 && val <= 1_000_000),
      "Budget must be between 100 and 1,000,000"
    ),
  projectStartDate: z.string().refine((val) => {
    const today = new Date();
    const input = new Date(val);
    today.setHours(0, 0, 0, 0);
    return input >= today;
  }, "Start date must be today or later"),
  acceptTerms: z.literal(true, {
    errorMap: () => ({ message: "You must accept terms" }),
  }),
});

export type OnboardingFormValues = z.infer<typeof onboardingSchema>;
