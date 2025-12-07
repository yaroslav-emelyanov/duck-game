import { RouterProvider } from "react-router/dom";

import { ThemeProvider } from "./contexts/theme";
import { SwrProvider } from "./contexts/swr";
import { router } from "./router";

export const App = () => (
  <SwrProvider>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </SwrProvider>
);
