import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

export interface MeterProps {
  /** Current value (0-100) */
  value: number;
  /** Minimum value (default: 0) */
  min?: number;
  /** Maximum value (default: 100) */
  max?: number;
  /** Variant style */
  variant?: "default" | "primary" | "success" | "warning" | "error";
  /** Size of the meter */
  size?: "small" | "medium" | "large";
  /** Show percentage label */
  showLabel?: boolean;
  /** Custom label text */
  label?: string;
  /** Whether to show value as text */
  showValue?: boolean;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Meter/Progress component for displaying measurements */
export const Meter = ({
  value,
  min = 0,
  max = 100,
  variant = "default",
  size = "medium",
  showLabel = false,
  label,
  showValue = false,
  style,
}: MeterProps) => {
  const percentage = Math.min(
    100,
    Math.max(0, ((value - min) / (max - min)) * 100),
  );

  const sizeStyles = {
    small: styles.small,
    medium: styles.medium,
    large: styles.large,
  };

  const variantStyles = {
    default: styles.defaultVariant,
    primary: styles.primaryVariant,
    success: styles.successVariant,
    warning: styles.warningVariant,
    error: styles.errorVariant,
  };

  return (
    <View style={[styles.container, style]}>
      {(showLabel || label) && (
        <View style={styles.labelContainer}>
          <Text style={styles.labelText}>{label || "Progress"}</Text>
          {showValue && (
            <Text style={styles.valueText}>{Math.round(percentage)}%</Text>
          )}
        </View>
      )}
      <View style={[styles.track, sizeStyles[size]]}>
        <View
          style={[
            styles.fill,
            variantStyles[variant],
            { width: `${percentage}%` },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  labelContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  labelText: {
    fontSize: 12,
    color: "#000000",
    fontWeight: "500",
  },
  valueText: {
    fontSize: 12,
    color: "#8E8E93",
  },
  track: {
    width: "100%",
    backgroundColor: "#E5E5EA",
    borderRadius: 100,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 100,
  },
  small: {
    height: 4,
  },
  medium: {
    height: 8,
  },
  large: {
    height: 12,
  },
  defaultVariant: {
    backgroundColor: "#8E8E93",
  },
  primaryVariant: {
    backgroundColor: "#007AFF",
  },
  successVariant: {
    backgroundColor: "#34C759",
  },
  warningVariant: {
    backgroundColor: "#FF9500",
  },
  errorVariant: {
    backgroundColor: "#FF3B30",
  },
});
