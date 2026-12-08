import type React from "react";

import { Page } from "~/components/page";
import { i18n } from "~/utils/i18n";

export const App: React.FC = () => (
	<i18n.Provider>
		<Page />
	</i18n.Provider>
);
