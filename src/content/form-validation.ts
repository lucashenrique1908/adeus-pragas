import { z } from "zod";
import { services } from "./services";

export const emailSchema = z.string().trim().email("invalidEmail");
export const phoneSchema = z
  .string()
  .trim()
  .refine(
    (value) =>
      /^\+?[\d ().-]+$/.test(value) &&
      /^\d{9,15}$/.test(value.replace(/\D/g, "")),
    "invalidPhone",
  );
export const nifSchema = z
  .string()
  .trim()
  .refine((value) => {
    if (!value) return true;
    if (!/^[1235689]\d{8}$/.test(value) || /^(\d)\1{8}$/.test(value))
      return false;
    const sum = [...value.slice(0, 8)].reduce(
      (total, digit, index) => total + Number(digit) * (9 - index),
      0,
    );
    const check = 11 - (sum % 11);
    return Number(value[8]) === (check > 9 ? 0 : check);
  }, "invalidNif");

export const contactSchema = z.object({
  name: z.string().trim().min(1, "required").max(120, "tooLong"),
  email: emailSchema,
  phone: phoneSchema,
  nif: nifSchema,
  service: z
    .string()
    .refine(
      (value) =>
        value === "other" || services.some((service) => service.slug === value),
      "required",
    ),
  request: z
    .string()
    .refine((value) => value === "new" || value === "existing", "required"),
  message: z.string().trim().max(2500, "tooLong"),
});
export const newsletterSchema = z.object({
  email: emailSchema,
  consent: z.boolean().refine(Boolean, "consentRequired"),
});
