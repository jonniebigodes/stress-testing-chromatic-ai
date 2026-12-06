import type { DimensionValue, StyleProp, ViewStyle } from "react-native";
import { StyleSheet, View } from "react-native";

import { useTheme } from "@/hooks/use-theme";

export interface DividerProps {
  /** Orientation of the divider */
  orientation?: "horizontal" | "vertical";
  /** Thickness of the divider line in pixels */
  thickness?: number;
  /** Color of the divider */
  color?: string;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Visual divider to separate content */
export const Divider = ({
  orientation = "horizontal",
  thickness = 1,
  color,
  style,
}: DividerProps) => {
  const theme = useTheme();
  const orientationStyle: ViewStyle =
    orientation === "horizontal"
      ? {
          height: thickness,
          width: "100%" as DimensionValue,
        }
      : {
          width: thickness,
          height: "100%" as DimensionValue,
        };

  return (
    <View
      style={[
        styles.divider,
        orientationStyle,
        { backgroundColor: color ?? theme.border },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  divider: {},
});
