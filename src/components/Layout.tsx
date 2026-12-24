import { Outlet, useLocation } from "react-router";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";
import ErrorBoundary from "./ErrorBoundary";

// every route renders inside this: sidebar (desktop) or bottom bar (phones) + page area
export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="shell">
      <Sidebar />
      <MobileNav />

      <main className="shell-main">
        {/* key resets the error when you navigate to another page */}
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
    </div>
  );
}
