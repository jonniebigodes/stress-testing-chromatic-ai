import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

export interface AlertProps {
  /** Alert title */
  title?: string;
  /** Alert message */
  message?: string;
  /** Alert variant */
  variant?: "info" | "success" | "warning" | "error";
  /** Orientation of the alert */
  orientation?: "vertical" | "horizontal";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Alert component for displaying messages */
export const Alert = ({
  title,
  message,
  variant = "info",
  orientation = "vertical",
  style,
}: AlertProps) => {
  const variantStyle = variantStyles[variant];
  const textColorStyle = textColorStyles[variant];
  const orientationStyle =
    orientation === "vertical" ? styles.vertical : styles.horizontal;

  return (
    <View style={[styles.alert, variantStyle, orientationStyle, style]}>
      {title && <Text style={[styles.title, textColorStyle]}>{title}</Text>}
      {message && (
        <Text style={[styles.message, textColorStyle]}>{message}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  alert: {
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
  },
  vertical: {
    flexDirection: "column",
    gap: 4,
  },
  horizontal: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    flexShrink: 1,
  },
  message: {
    fontSize: 14,
    flexShrink: 1,
  },
});

const variantStyles = StyleSheet.create({
  info: {
    backgroundColor: "#E3F2FD",
    borderLeftColor: "#2196F3",
  },
  success: {
    backgroundColor: "#E8F5E9",
    borderLeftColor: "#4CAF50",
  },
  warning: {
    backgroundColor: "#FFF3E0",
    borderLeftColor: "#FF9800",
  },
  error: {
    backgroundColor: "#FFEBEE",
    borderLeftColor: "#F44336",
  },
});

const textColorStyles = StyleSheet.create({
  info: {
    color: "#1565C0",
  },
  success: {
    color: "#2E7D32",
  },
  warning: {
    color: "#E65100",
  },
  error: {
    color: "#C62828",
  },
});
