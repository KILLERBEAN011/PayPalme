import { z } from "zod";

export const profileImageSchema = z
  .string()
  .max(400_000)
  .regex(/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/)
  .nullable();
