import {
	adviceResponseSchema,
	type AdviceResponse,
} from "#/lib/schema/advice-schema";
import { createServerFn } from "@tanstack/react-start";

export const getAdvice = createServerFn().handler(async () => {
	const url = "https://api.adviceslip.com/advice";

	let advice: AdviceResponse;

	try {
		const response = await fetch(url);

		if (!response.ok) {
			throw new Error("Failed to fetch location data");
		}

		const rawApiData = await response.json();
		const result = adviceResponseSchema.safeParse(rawApiData);

		if (result.error) {
			throw new Error(result.error?.message);
		}

		advice = result.data;
	} catch (error) {
		if (error instanceof Error) {
			throw new Error(error.message);
		} else {
			throw new Error("Something went wrong");
		}
	}

	return advice;
});
