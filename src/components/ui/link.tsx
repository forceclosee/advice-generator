import type { ComponentPropsWithRef } from "react";
import { createLink, type LinkComponent } from "@tanstack/react-router";

import { cn } from "#/utils/class-helper";

const BaseLink = ({
	ref,
	children,
	className,
	...props
}: ComponentPropsWithRef<"a">) => {
	return (
		<a
			ref={ref}
			className={cn(
				"bg-bg-element shadow-shadow squircle rounded-lg px-4 shadow-sm max-block-max min-block-10 active:not-aria-disabled:scale-95",
				className,
			)}
			{...props}>
			{children}
		</a>
	);
};

const CreatedLinkComponent = createLink(BaseLink);

export const Link: LinkComponent<typeof BaseLink> = (props) => {
	return <CreatedLinkComponent preload={"intent"} {...props} />;
};
