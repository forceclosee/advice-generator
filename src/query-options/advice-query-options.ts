import { queryOptions } from "@tanstack/react-query";

import { getAdvice } from "#/utils/advice.functions";

export const adviceQueryOptions = () => {
	return queryOptions({
		queryKey: ["advice"],
		queryFn: () => getAdvice(),
		refetchOnWindowFocus: false,
		refetchOnMount: false,
		staleTime: Infinity,
		retry: false,
	});
};
