import { useState } from "react";
import { NavLink, useLocation } from "react-router";
import { FiChevronDown, FiChevronsLeft, FiChevronsRight } from "react-icons/fi";
import { HOME, NAV_GROUPS, SETTINGS, isOn, type NavItem } from "../lib/nav";
import { useTheme } from "../hooks/LOCAL/useTheme";
import { useShortcuts } from "../hooks/LOCAL/useShortcuts";
import { useLocalStorage } from "../hooks/LOCAL/useLocalStorage";

const link = ({ href, label, icon }: NavItem) => (
  // NavLink adds .active on the current page; `end` so "/" isn't active everywhere
  <NavLink key={href} to={href} end={href === "/"} className="side-link" title={label}>
    <span className="side-icon">{icon}</span>
    <span className="side-label">{label}</span>
  </NavLink>
);

// desktop: fixed left sidebar (collapsible with ` or Space); phones get MobileNav instead
export default function Sidebar() {
  const { toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem("sidebar-collapsed") === "true");
  // groups folded by hand, remembered per browser
  const [folded, setFolded] = useLocalStorage<string[]>("sidebar-folded", []);

  const toggle = () =>
    setCollapsed((v) => {
      localStorage.setItem("sidebar-collapsed", String(!v));
      return !v;
    });

  const fold = (title: string) =>
    setFolded((old) => (old.includes(title) ? old.filter((t) => t !== title) : [...old, title]));

  // global shortcuts, listed on the Info page: keep both in sync
  useShortcuts({ "`": toggle, " ": toggle, "ctrl+j": toggleTheme });

  return (
    <nav className={`side ${collapsed ? "is-collapsed" : ""}`} aria-label="Main">
      {/* the whole header is the collapse/expand button; collapsed, the logo turns into the chevron on hover */}
      <button
        type="button"
        className="side-brand"
        onClick={toggle}
        aria-expanded={!collapsed}
        aria-label="Toggle sidebar"
        title="Toggle sidebar (` / Space)"
      >
        <span className="side-logo" aria-hidden>
          <span className="side-logo-letter">I</span>
          <FiChevronsRight className="side-logo-expand" />
        </span>
        <span className="side-label side-brand-name">IELTS Live</span>
        <span className="side-collapse side-label" aria-hidden>
          <FiChevronsLeft />
        </span>
      </button>

      <div className="side-scroll">
        {link(HOME)}

        {/* a heading folds its group. Folded, it shows how many items hide inside, lit when one of them is open */}
        {NAV_GROUPS.map(({ title, items }) => {
          const isFolded = folded.includes(title);
          const hasActive = items.some((i) => isOn(pathname, i.href));
          return (
            <div key={title} className={`side-group ${isFolded ? "is-folded" : ""}`}>
              <button
                type="button"
                className="side-heading"
                aria-expanded={!isFolded}
                aria-label={title}
                onClick={() => fold(title)}
                title={isFolded ? `Show ${title}` : `Hide ${title}`}
              >
                <span className="side-heading-text">{title}</span>
                {isFolded && (
                  <span className={`side-heading-count ${hasActive ? "has-active" : ""}`}>{items.length}</span>
                )}
                <FiChevronDown className="side-heading-caret" aria-hidden />
              </button>
              {/* inert: folded links can't be reached with Tab */}
              <div className="side-group-body" inert={isFolded}>
                <div>{items.map(link)}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="side-foot">{link(SETTINGS)}</div>
    </nav>
  );
}
