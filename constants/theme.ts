/**
 * Shared design tokens for light and dark mode.
 */

import { DarkTheme, DefaultTheme, type Theme } from "@react-navigation/native";
import { Platform } from "react-native";

const tintColorLight = "#0A7EA4";
const tintColorDark = "#F5F7FA";

export const Colors = {
  light: {
    text: "#11181C",
    textMuted: "#5B6675",
    background: "#F4F7FB",
    surface: "#FFFFFF",
    surfaceMuted: "#EAF0F6",
    tint: tintColorLight,
    link: tintColorLight,
    icon: "#687076",
    border: "#D7DEE7",
    danger: "#D92D20",
    success: "#1F9D55",
    switchTrackOn: tintColorLight,
    switchTrackOff: "#CDD6E1",
    switchThumb: "#FFFFFF",
    buttonPrimaryBackground: tintColorLight,
    buttonPrimaryText: "#FFFFFF",
    buttonSecondaryBackground: "#FFFFFF",
    buttonSecondaryBorder: "#C5CED8",
    buttonSecondaryText: "#11181C",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    textMuted: "#9BA1A6",
    background: "#151718",
    surface: "#1E2329",
    surfaceMuted: "#28303A",
    tint: tintColorDark,
    link: "#7DD3FC",
    icon: "#9BA1A6",
    border: "#323A45",
    danger: "#F97066",
    success: "#32D583",
    switchTrackOn: "#7DD3FC",
    switchTrackOff: "#3A4350",
    switchThumb: "#F5F7FA",
    buttonPrimaryBackground: "#7DD3FC",
    buttonPrimaryText: "#11181C",
    buttonSecondaryBackground: "#1E2329",
    buttonSecondaryBorder: "#4B5563",
    buttonSecondaryText: "#ECEDEE",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
  },
} as const;

export type AppColorScheme = keyof typeof Colors;

export const NavigationThemes: Record<AppColorScheme, Theme> = {
  light: {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: Colors.light.tint,
      background: Colors.light.background,
      card: Colors.light.surface,
      text: Colors.light.text,
      border: Colors.light.border,
      notification: Colors.light.danger,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: Colors.dark.tint,
      background: Colors.dark.background,
      card: Colors.dark.surface,
      text: Colors.dark.text,
      border: Colors.dark.border,
      notification: Colors.dark.danger,
    },
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
