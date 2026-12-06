import { ThemeProvider } from "@react-navigation/native";
import type { Decorator } from "@storybook/react-native";
import { useLayoutEffect, type ReactNode } from "react";
import { Appearance, View } from "react-native";

import { Colors, NavigationThemes } from "@/constants/theme";

/**
 * Forces React Native's color scheme for the story lifetime so `useColorScheme()` /
 * `useTheme()` match the Storybook theme. Cleanup resets to system (`null`), same
 * pattern as `applyThemePreference` in `use-theme-preference.ts`.
 */
function StorybookColorScheme({
  scheme,
  children,
}: {
  scheme: "light" | "dark";
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    Appearance.setColorScheme(scheme);
    return () => {
      Appearance.setColorScheme(null);
    };
  }, [scheme]);

  return <>{children}</>;
}

function createThemeDecorator(theme: "light" | "dark"): Decorator {
  return (Story) => (
    <StorybookColorScheme scheme={theme}>
      <ThemeProvider value={NavigationThemes[theme]}>
        <View
          style={{
            padding: 44,
            flex: 1,
            backgroundColor: Colors[theme].background,
          }}
        >
          <Story />
        </View>
      </ThemeProvider>
    </StorybookColorScheme>
  );
}

export const withLightTheme = createThemeDecorator("light");
export const withDarkTheme = createThemeDecorator("dark");
