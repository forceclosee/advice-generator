import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "advice-generator",
		compatibilityDate: "2026-12-29",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "@tanstack/react-start/server-entry",
	},
});
