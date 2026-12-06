import type { ReactNode } from "react";
import type { StyleProp, TextStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

export interface LabelProps {
  /** Label text */
  text: string;
  /** Whether the field is required */
  required?: boolean;
  /** Whether the field has an error */
  error?: boolean;
  /** Additional helper text */
  helperText?: string;
  /** Size of the label */
  size?: "small" | "medium" | "large";
  /** Custom style */
  style?: StyleProp<TextStyle>;
  /** Content to label (usually form input) */
  children?: ReactNode;
}

/** Label component for form fields */
export const Label = ({
  text,
  required = false,
  error = false,
  helperText,
  size = "medium",
  style,
  children,
}: LabelProps) => {
  const sizeStyles = {
    small: styles.small,
    medium: styles.medium,
    large: styles.large,
  };

  return (
    <View style={styles.container}>
      <Text
        style={[styles.label, sizeStyles[size], error && styles.error, style]}
      >
        {text}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      {helperText && (
        <Text style={[styles.helperText, error && styles.errorHelper]}>
          {helperText}
        </Text>
      )}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    color: "#000000",
    fontWeight: "500",
    marginBottom: 4,
  },
  small: {
    fontSize: 12,
  },
  medium: {
    fontSize: 14,
  },
  large: {
    fontSize: 16,
  },
  required: {
    color: "#FF3B30",
  },
  error: {
    color: "#FF3B30",
  },
  helperText: {
    fontSize: 12,
    color: "#8E8E93",
    marginTop: 4,
  },
  errorHelper: {
    color: "#FF3B30",
  },
});
