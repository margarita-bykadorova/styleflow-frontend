import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";

const HEADER_VARIANTS = {
  "/": "home",
  "/pages": "dashboard",
};

export default function Layout() {
  const location = useLocation();

  return (
    <div className="site-wrapper">
      <Header variant={HEADER_VARIANTS[location.pathname] || "default"} />

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
