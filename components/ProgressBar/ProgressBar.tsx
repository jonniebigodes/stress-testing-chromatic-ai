import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

export interface ProgressBarProps {
  /** Progress value (0-100) */
  value?: number;
  /** Label text */
  label?: string;
  /** Orientation of the progress bar */
  orientation?: "vertical" | "horizontal";
  /** Size of the progress bar */
  size?: "small" | "medium" | "large";
  /** Color variant */
  variant?: "primary" | "success" | "warning" | "error";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** ProgressBar component for showing progress */
export const ProgressBar = ({
  value = 0,
  label,
  orientation = "horizontal",
  size = "medium",
  variant = "primary",
  style,
}: ProgressBarProps) => {
  const clampedValue = Math.min(100, Math.max(0, value));
  const sizeStyle =
    orientation === "vertical"
      ? verticalSizeStyles[size]
      : horizontalSizeStyles[size];
  const variantStyle = variantStyles[variant];
  const orientationStyle =
    orientation === "vertical" ? styles.vertical : styles.horizontal;
  const trackOrientationStyle =
    orientation === "vertical" ? styles.trackVertical : styles.trackHorizontal;

  return (
    <View style={[styles.container, orientationStyle, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.track, sizeStyle, trackOrientationStyle]}>
        <View style={[styles.fillContainer, { flex: clampedValue }]}>
          <View style={[styles.fill, variantStyle]} />
        </View>
        <View style={{ flex: 100 - clampedValue }} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  horizontal: {
    flexDirection: "column",
  },
  vertical: {
    flexDirection: "row",
    alignItems: "center",
  },
  track: {
    backgroundColor: "#E5E5EA",
    borderRadius: 999,
    overflow: "hidden",
  },
  trackHorizontal: {
    height: 8,
    flexDirection: "row",
  },
  trackVertical: {
    width: 8,
    flexDirection: "column",
  },
  fillContainer: {
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    width: "100%",
    borderRadius: 999,
  },
  label: {
    fontSize: 14,
    color: "#000000",
    flexShrink: 1,
  },
});

const horizontalSizeStyles = StyleSheet.create({
  small: {
    minWidth: 150,
  },
  medium: {
    minWidth: 200,
  },
  large: {
    minWidth: 250,
  },
});

const verticalSizeStyles = StyleSheet.create({
  small: {
    minHeight: 150,
  },
  medium: {
    minHeight: 200,
  },
  large: {
    minHeight: 250,
  },
});

const variantStyles = StyleSheet.create({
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
