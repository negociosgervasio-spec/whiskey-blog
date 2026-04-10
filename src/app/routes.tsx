import { createBrowserRouter } from "react-router";
import { MainLayout } from "./layouts/MainLayout";
import { Home } from "./pages/Home";
import { Post } from "./pages/Post";
import { Category } from "./pages/Category";
import { Search } from "./pages/Search";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "post/:id", Component: Post },
      { path: "category/:slug", Component: Category },
      { path: "search", Component: Search },
      { path: "*", Component: Home },
    ],
  },
]);