import { z } from "zod";

export const onboardingSchema = z.object({
  fullName: z
    .string()
    .min(2)
    .max(80)
    .regex(
      /^[a-zA-Z\s'-]+$/,
      "Only letters, spaces, apostrophes, and hyphens allowed"
    ),
  email: z.string().email(),
  companyName: z.string().min(2).max(100),
  services: z
    .array(z.enum(["UI/UX", "Branding", "Web Dev", "Mobile App"]))
    .min(1),
  budgetUsd: z
    .number()
    .int()
    .min(100)
    .max(1_000_000)
    .optional()
    .or(z.literal("")),
  projectStartDate: z.string().refine(
    (date) => {
      const today = new Date();
      const inputDate = new Date(date);
      return inputDate >= today;
    },
    { message: "Date must be today or later" }
  ),
  acceptTerms: z.literal(true, {
    errorMap: () => ({ message: "You must accept the terms" }),
  }),
});

export type OnboardingFormData = z.infer<typeof onboardingSchema>;
