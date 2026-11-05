import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layout/RootLayout";
import { Dashboard } from "./pages/Dashboard";
import { StudentsList } from "./pages/StudentsList";
import { StudentProfile } from "./pages/StudentProfile";
import { ReportsView } from "./pages/ReportsView";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "students", Component: StudentsList },
      { path: "students/:id", Component: StudentProfile },
      { path: "reports", Component: ReportsView },
    ],
  },
]);
