import React from "react";
import { createRoot } from "react-dom/client";

import { App } from "./app.tsx";
import { i18n } from "./utils/i18n";

import "./main.css";
import "./vite-env.d.ts";

const start = async () => {
	try {
		await i18n.loadNamespaces();
	} catch {
		// The backend logs failed loads; render with any available fallback.
	}
	// oxlint-disable-next-line typescript/no-non-null-assertion
	createRoot(document.querySelector("#root")!).render(
		<React.StrictMode>
			<App />
		</React.StrictMode>,
	);
};

// oxlint-disable-next-line unicorn/prefer-top-level-await -- Keep Vite's default browser target.
void start();
