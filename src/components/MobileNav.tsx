import { NavLink, useLocation } from "react-router";
import { HOME, NAV_GROUPS, SETTINGS, isOn, type NavItem } from "../lib/nav";
import { useFlipMenu } from "../hooks/LOCAL/useFlipMenu";

const ITEMS = NAV_GROUPS.flatMap((g) => g.items);
const FIXED = ITEMS.filter((i) => !i.flip);
const FLIP = ITEMS.filter((i) => i.flip);
const FLIP_HREFS = FLIP.map((i) => i.href);

// phones: a floating glass bar at the bottom. The main pages have their own button; the rest
// share one rotating slot (swipe it up or down for the next one)
export default function MobileNav() {
  const { pathname } = useLocation();
  const active = FLIP_HREFS.find((href) => isOn(pathname, href)) ?? null;
  const flip = useFlipMenu(FLIP_HREFS, active);

  const link = (item: NavItem, className = "", extra?: object) => (
    <NavLink
      key={item.href}
      to={item.href}
      end={item.href === "/"}
      className={({ isActive }) => `mnav-item ${className} ${isActive ? "active" : ""}`}
      title={item.label}
      aria-label={item.label}
      {...extra}
    >
      <span className="mnav-icon">{item.icon}</span>
    </NavLink>
  );

  return (
    <nav className="mnav" aria-label="Main">
      {link(HOME)}
      {FIXED.map((i) => link(i))}
      {FLIP.filter((i) => flip.isShowing(i.href)).map((i) => link(i, flip.className, flip.bind(i.href)))}
      {link(SETTINGS)}
    </nav>
  );
}
