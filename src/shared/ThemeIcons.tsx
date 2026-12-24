import type { ReactNode } from "react";
import { FiSun, FiMoon, FiFeather, FiDroplet, FiCloud, FiWind, FiFileText, FiCoffee, FiTriangle } from "react-icons/fi";
import type { Theme } from "../lib/themes";

export const THEME_ICONS: Record<Theme, ReactNode> = {
  light: <FiSun />,
  dark: <FiMoon />,
  linen: <FiFeather />,
  matte: <FiCloud />,
  sage: <FiWind />,
  paper: <FiFileText />,
  hygge: <FiCoffee />,
  spruce: <FiTriangle />,
  fjord: <FiDroplet />,
};
