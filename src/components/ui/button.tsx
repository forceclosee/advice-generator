import { cn } from "#/utils/class-helper";
import type { ComponentPropsWithRef } from "react";

export function Button({
	className,
	type = "button",
	...props
}: ComponentPropsWithRef<"button">) {
	return (
		<button
			type={type}
			{...props}
			className={cn(
				"text-text trim-text bg-bg-element shadow-shadow squircle flex cursor-pointer items-center justify-center rounded-lg px-4 font-medium shadow-sm transition-[scale] duration-200 max-block-max min-block-10.75 *:shrink-0 active:not-disabled:scale-95 disabled:cursor-not-allowed",
				className,
			)}
		/>
	);
}
