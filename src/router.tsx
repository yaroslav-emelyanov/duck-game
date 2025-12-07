import { createBrowserRouter, Navigate } from "react-router";

import { Round } from "./pages/round";
import { Login } from "./pages/login";
import { Rounds } from "./pages/rounds";

import { authMiddleware, notAuthMiddleware } from "./middlewares/auth";
import { Layout } from "./layout";
import { userLoader } from "./contexts/user";
import { LoadingIndicator } from "./components/loading-indicator";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
    middleware: [notAuthMiddleware],
    HydrateFallback: LoadingIndicator,
  },
  {
    Component: Layout,
    middleware: [authMiddleware],
    loader: userLoader,
    HydrateFallback: LoadingIndicator,
    children: [
      {
        path: "/rounds",
        Component: Rounds,
      },
      {
        path: "/rounds/:id",
        Component: Round,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);
