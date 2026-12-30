import AdviceWrapper from "#/components/advice";
import { adviceQueryOptions } from "#/query-options/advice-query-options";

import { noop } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
	loader: async ({ context: { queryClient } }) => {
		void queryClient.query(adviceQueryOptions()).catch(noop);
	},
	component: Home,
});

function Home() {
	return (
		<main className="min-block-full">
			<div className="grid place-content-center p-[clamp(1rem,0.4221rem+2.4653vw,2rem)] min-block-full">
				<h1 className="sr-only text-4xl">Random Advice Generator</h1>

				<AdviceWrapper />
			</div>
		</main>
	);
}
