import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

export interface TooltipProps {
  /** Tooltip text */
  text: string;
  /** Position of the tooltip */
  position?: "top" | "bottom" | "left" | "right";
  /** Orientation of the tooltip */
  orientation?: "vertical" | "horizontal";
  /** Size of the tooltip */
  size?: "small" | "medium" | "large";
  /** Background color variant */
  variant?: "dark" | "light" | "primary" | "success" | "warning" | "error";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Tooltip component for displaying hints */
export const Tooltip = ({
  text,
  position = "top",
  orientation = "horizontal",
  size = "medium",
  variant = "dark",
  style,
}: TooltipProps) => {
  const variantStyle = variantStyles[variant];
  const textVariantStyle = textVariantStyles[variant];
  const sizeStyle = sizeStyles[size];
  const textSizeStyle = textSizeStyles[size];
  const orientationStyle =
    orientation === "vertical" ? styles.vertical : styles.horizontal;

  return (
    <View
      style={[styles.tooltip, variantStyle, sizeStyle, orientationStyle, style]}
    >
      <Text style={[styles.text, textVariantStyle, textSizeStyle]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tooltip: {
    borderRadius: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  horizontal: {
    flexDirection: "row",
  },
  vertical: {
    flexDirection: "column",
  },
  text: {
    fontWeight: "500",
    flexShrink: 1,
  },
});

const sizeStyles = StyleSheet.create({
  small: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  medium: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  large: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});

const textSizeStyles: Record<string, TextStyle> = {
  small: {
    fontSize: 10,
  },
  medium: {
    fontSize: 12,
  },
  large: {
    fontSize: 14,
  },
};

const variantStyles = StyleSheet.create({
  dark: {
    backgroundColor: "#333333",
  },
  light: {
    backgroundColor: "#F5F5F5",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  primary: {
    backgroundColor: "#007AFF",
  },
  success: {
    backgroundColor: "#34C759",
  },
  warning: {
    backgroundColor: "#FF9500",
  },
  error: {
    backgroundColor: "#FF3B30",
  },
});

const textVariantStyles = StyleSheet.create({
  dark: {
    color: "#FFFFFF",
  },
  light: {
    color: "#333333",
  },
  primary: {
    color: "#FFFFFF",
  },
  success: {
    color: "#FFFFFF",
  },
  warning: {
    color: "#FFFFFF",
  },
  error: {
    color: "#FFFFFF",
  },
});
