import { z } from "zod";

import { FULFILMENTS } from "./pricing";

export const orderSchema = z
  .object({
    items: z
      .array(z.object({ id: z.string().max(60), qty: z.number().int().min(1).max(99) }))
      .min(1)
      .max(60),
    fulfilment: z.enum(FULFILMENTS),
    name: z.string().trim().min(2).max(80),
    phone: z.string().trim().min(7).max(20),
    address: z.string().trim().max(300),
    notes: z.string().trim().max(500),
  })
  .refine((d) => d.fulfilment === "pickup" || d.address.length >= 5, {
    message: "A delivery address is required",
    path: ["address"],
  });

export type OrderInput = z.input<typeof orderSchema>;

export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(7).max(20),
  email: z.union([z.literal(""), z.email().max(160)]),
  occasion: z.string().trim().min(2).max(60),
  eventDate: z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]),
  guests: z.number().int().min(1).max(5000).nullable(),
  message: z.string().trim().min(5).max(1500),
  trap: z.string().max(200),
});

export type InquiryInput = z.input<typeof inquirySchema>;

/** Search params on /order-confirmed. Bad values are dropped rather than failing the page. */
export const confirmSearchSchema = z.object({
  ref: z
    .string()
    .regex(/^CK-[A-Z0-9]{6}$/)
    .optional()
    .catch(undefined),
  total: z.coerce.number().int().positive().optional().catch(undefined),
  by: z.enum(FULFILMENTS).optional().catch(undefined),
});

export type ConfirmSearch = z.infer<typeof confirmSearchSchema>;
