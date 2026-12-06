import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

export interface BadgeProps {
  /** Badge text */
  label: string;
  /** Badge variant */
  variant?: "primary" | "secondary" | "success" | "warning" | "error" | "info";
  /** Badge size */
  size?: "small" | "medium" | "large";
  /** Orientation of the badge */
  orientation?: "vertical" | "horizontal";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Badge component for displaying status or labels */
export const Badge = ({
  label,
  variant = "primary",
  size = "medium",
  orientation = "horizontal",
  style,
}: BadgeProps) => {
  const variantStyle = variantStyles[variant];
  const sizeStyle = sizeStyles[size];
  const textSizeStyle = textSizeStyles[size];
  const orientationStyle =
    orientation === "vertical" ? styles.vertical : styles.horizontal;

  return (
    <View
      style={[styles.badge, variantStyle, sizeStyle, orientationStyle, style]}
    >
      <Text style={[styles.text, textSizeStyle]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  horizontal: {
    flexDirection: "row",
  },
  vertical: {
    flexDirection: "column",
  },
  text: {
    fontWeight: "600",
    color: "#FFFFFF",
    flexShrink: 1,
  },
});

const variantStyles = StyleSheet.create({
  primary: {
    backgroundColor: "#007AFF",
  },
  secondary: {
    backgroundColor: "#8E8E93",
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
  info: {
    backgroundColor: "#5AC8FA",
  },
});

const sizeStyles = StyleSheet.create({
  small: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  medium: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  large: {
    paddingHorizontal: 16,
    paddingVertical: 6,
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
