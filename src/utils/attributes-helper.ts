type Value = number | undefined;

export const getSizesValue = (value: Value): string | undefined => {
	switch (typeof value) {
		case "undefined":
			return undefined;

		case "number":
			return `${value / 16}rem`;
	}
};
