import { Platform } from "react-native";

// Same palette as the TechNest web app
export const colors = {
  navy: "#14213b",
  blue: "#2868d7",
  blueDark: "#174da8",
  muted: "#78869b",
  line: "#e6ebf2",
  surface: "#ffffff",
  soft: "#eef3fa",
  bg: "#f7f9fc",
  danger: "#dc2626",
  dangerBg: "#fdecec",
  success: "#16a34a",
  successBg: "#e8f7ee",
  warn: "#b45309",
  warnBg: "#fef3c7",
};

export const shadow = Platform.select({
  ios: {
    shadowColor: "#193053",
    shadowOpacity: 0.09,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
  },
  android: { elevation: 3 },
});

export const formatPrice = (n) =>
  `${Number(n || 0).toLocaleString("en-US")} DZD`;
