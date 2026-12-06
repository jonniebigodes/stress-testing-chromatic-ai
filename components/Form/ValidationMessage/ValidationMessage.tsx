import type { ReactNode } from "react";
import type { StyleProp, TextStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

export interface ValidationMessageProps {
  /** Message text */
  message: string;
  /** Type of validation message */
  type?: "error" | "warning" | "success" | "info";
  /** Size of the message */
  size?: "small" | "medium";
  /** Optional icon */
  icon?: ReactNode;
  /** Custom style */
  style?: StyleProp<TextStyle>;
}

/** ValidationMessage component for form field feedback */
export const ValidationMessage = ({
  message,
  type = "error",
  size = "medium",
  icon,
  style,
}: ValidationMessageProps) => {
  const typeStyles = {
    error: styles.error,
    warning: styles.warning,
    success: styles.success,
    info: styles.info,
  };

  const sizeStyles = {
    small: styles.small,
    medium: styles.medium,
  };

  const defaultIcons = {
    error: "✕",
    warning: "⚠",
    success: "✓",
    info: "ℹ",
  };

  return (
    <View style={styles.container}>
      {(icon || icon === undefined) && (
        <Text style={[styles.icon, typeStyles[type], sizeStyles[size]]}>
          {icon || defaultIcons[type]}
        </Text>
      )}
      <Text style={[styles.message, typeStyles[type], sizeStyles[size], style]}>
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    marginTop: 4,
  },
  icon: {
    fontWeight: "600",
  },
  message: {
    flex: 1,
    lineHeight: 18,
  },
  small: {
    fontSize: 11,
  },
  medium: {
    fontSize: 12,
  },
  error: {
    color: "#FF3B30",
  },
  warning: {
    color: "#FF9500",
  },
  success: {
    color: "#34C759",
  },
  info: {
    color: "#007AFF",
  },
});
