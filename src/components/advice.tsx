import {
	QueryErrorResetBoundary,
	useSuspenseQuery,
} from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";
import { Suspense } from "react";
import { RefreshCw } from "lucide-react";

import { adviceQueryOptions } from "#/query-options/advice-query-options";
import { cn } from "#/utils/class-helper";

import { Button } from "#/components/ui/button";
import { Skeleton } from "#/components/ui/skeleton";
import { Dice } from "#/components/icon/dice";

import dividerMobile from "#/icons/pattern-divider-mobile.svg";
import dividerDesktop from "#/icons/pattern-divider-desktop.svg";

export default function AdviceWrapper() {
	return (
		<QueryErrorResetBoundary>
			{({ reset }) => (
				<ErrorBoundary
					onReset={reset}
					fallbackRender={({ resetErrorBoundary }) => (
						<ErrorFallback resetErrorBoundary={resetErrorBoundary} />
					)}>
					<Suspense fallback={<AdviceSkeleton />}>
						<AdviceCard />
					</Suspense>
				</ErrorBoundary>
			)}
		</QueryErrorResetBoundary>
	);
}

function AdviceCard() {
	const { data, refetch, isFetching } = useSuspenseQuery(adviceQueryOptions());

	return (
		<div className="grid justify-items-center rounded-2xl bg-bg-card p-[clamp(2.5rem,2.211rem+1.2326vw,3rem)] max-inline-135 squircle">
			<span
				className={cn(
					"text-[clamp(0.6875rem,0.6152rem+0.3081vw,0.8125rem)] font-medium tracking-[0.3em] text-primary uppercase",
					{ "opacity-60": isFetching },
				)}>
				Advice #{data.slip.id}
			</span>

			<blockquote className="mbs-5.5">
				<p
					className={cn(
						"text-center text-[clamp(1.5rem,1.3555rem+0.6163vw,1.75rem)] font-extrabold",
						{ "opacity-60": isFetching },
					)}>
					“{data.slip.advice}”
				</p>
			</blockquote>

			<picture
				className="mbs-[clamp(1.4375rem,0.8958rem+2.3112vw,2.375rem)]"
				aria-hidden>
				<source media="(width >= 40rem)" srcSet={dividerDesktop} />
				<img
					src={dividerMobile}
					alt=""
					className="origin-center object-cover"
				/>
			</picture>

			<Button
				variant="dice"
				onClick={() => refetch()}
				disabled={isFetching}
				className={cn(
					"mbs-[clamp(2.0625rem,1.8097rem+1.0785vw,2.5rem)] -mbe-[clamp(4rem,3.4221rem+2.4653vw,5rem)]",
					{ "opacity-60": isFetching },
				)}
				title="Generate new advice"
				aria-label="Generate new advice">
				{isFetching ? <span className="loader" /> : <Dice />}
			</Button>
		</div>
	);
}

function AdviceSkeleton() {
	return (
		<div className="grid justify-center rounded-2xl bg-bg-card p-[clamp(2.5rem,2.211rem+1.2326vw,3rem)] max-inline-135 squircle">
			<Skeleton width={160} className="mx-auto" />

			<div className="mbs-7 grid gap-2">
				<Skeleton height={34} />
				<Skeleton height={34} width={350} className="mx-auto" />
			</div>

			<picture
				className="mbs-[clamp(1.4375rem,0.8958rem+2.3112vw,2.375rem)]"
				aria-hidden>
				<source media="(width >= 40rem)" srcSet={dividerDesktop} />
				<img
					src={dividerMobile}
					alt=""
					className="origin-center object-cover"
				/>
			</picture>

			<Button
				variant="dice"
				className="mx-auto mbs-[clamp(2.0625rem,1.8097rem+1.0785vw,2.5rem)] -mbe-[clamp(4rem,3.4221rem+2.4653vw,5rem)]"
				title="Generate new advice"
				aria-label="Generate new advice">
				<Dice />
			</Button>
		</div>
	);
}

interface ErrorFallbackProps {
	resetErrorBoundary: () => void;
}

function ErrorFallback({ resetErrorBoundary }: ErrorFallbackProps) {
	return (
		<div className="px-fluid-500 flex flex-col items-center justify-center py-8 text-center">
			<h2 className="text-2xl">Something went wrong</h2>
			<p className="mbs-6">
				We couldn't get the advice. Please try again in a few moments.
			</p>
			<Button
				className="mbs-4 flex gap-2 *:shrink-0"
				onClick={resetErrorBoundary}>
				<RefreshCw className="block-[1.1em] inline-auto" />
				<span>Retry</span>
			</Button>
		</div>
	);
}
