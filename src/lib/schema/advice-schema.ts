import { z } from "zod";

const slipSchema = z.object({
	id: z.int().positive(),
	advice: z.string(),
});

export const adviceResponseSchema = z.object({
	slip: slipSchema,
});

export type AdviceResponse = z.infer<typeof adviceResponseSchema>;
