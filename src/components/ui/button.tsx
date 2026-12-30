import { cn } from "#/utils/class-helper";
import type { ComponentPropsWithRef } from "react";

interface Props extends ComponentPropsWithRef<"button"> {
	variant?: "plain" | "primary" | "dice";
}

export function Button({
	className,
	variant = "primary",
	type = "button",
	...props
}: Props) {
	return (
		<button
			type={type}
			{...props}
			className={cn(
				"flex origin-bottom cursor-pointer items-center justify-center font-medium text-text-inverse transition-[scale,box-shadow] duration-200 max-inline-max trim-text *:shrink-0 active:not-disabled:scale-95 disabled:cursor-not-allowed",
				{
					"rounded-lg bg-primary px-4 max-block-max min-block-10.75 squircle hover:scale-102":
						variant === "primary",
				},
				{
					"rounded-full bg-primary p-5 hover:shadow-[0_0_10px_10px,0_0_20px_20px] hover:shadow-primary/20":
						variant === "dice",
				},
				className,
			)}
		/>
	);
}
