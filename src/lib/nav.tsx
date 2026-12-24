import type { ReactNode } from "react";
import {
  FiBarChart2,
  FiCheckSquare,
  FiClock,
  FiEdit3,
  FiGrid,
  FiHeadphones,
  FiInfo,
  FiMessageCircle,
  FiSettings,
} from "react-icons/fi";

export type NavItem = {
  href: string;
  label: string;
  icon: ReactNode;
  flip?: boolean; // phones: shares the rotating slot of the bottom bar instead of having its own
};

// one list for both menus: components/Sidebar.tsx (desktop) and components/MobileNav.tsx (phones)
export const HOME: NavItem = { href: "/", label: "Home", icon: <FiGrid /> };
export const SETTINGS: NavItem = { href: "/settings", label: "Settings", icon: <FiSettings /> };

export const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Practise",
    items: [
      { href: "/test", label: "Real test", icon: <FiClock /> },
      { href: "/practice", label: "Practice", icon: <FiEdit3 /> },
      { href: "/answer-sheet", label: "Listening & Reading", icon: <FiHeadphones /> },
    ],
  },
  {
    title: "Progress",
    items: [
      { href: "/history", label: "History", icon: <FiBarChart2 />, flip: true },
      { href: "/todo", label: "To-do", icon: <FiCheckSquare />, flip: true },
    ],
  },
  {
    title: "Help",
    items: [
      { href: "/info", label: "Info", icon: <FiInfo />, flip: true },
      { href: "/feedback", label: "Feedback", icon: <FiMessageCircle />, flip: true },
    ],
  },
];

// "/practice/t1-3" belongs to "/practice"
export const isOn = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);
