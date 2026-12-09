import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { Blog } from "./pages/Blog";
import { BlogPost } from "./pages/BlogPost";
import { AppContainer } from "./AppContainer";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/app",
    element: <AppContainer />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/:slug",
    element: <BlogPost />,
  },
]);
