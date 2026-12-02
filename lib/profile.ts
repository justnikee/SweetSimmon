import { z } from "zod";

export const profileFields = {
  full_name: z.string().trim().min(1).max(150),
  phone: z.string().trim().max(40),
  address: z.string().trim().max(250),
  city: z.string().trim().max(100),
  state: z.string().trim().max(100),
  country: z.string().trim().max(100),
  postal_code: z.string().trim().max(20),
};

export const profileSchema = z.object(profileFields);
export type ProfileInput = z.infer<typeof profileSchema>;
