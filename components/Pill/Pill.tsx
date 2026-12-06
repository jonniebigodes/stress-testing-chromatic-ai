import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface PillProps {
  /** Text label */
  label: string;
  /** Variant style */
  variant?: "default" | "primary" | "success" | "warning" | "error";
  /** Size of the pill */
  size?: "small" | "medium" | "large";
  /** Whether the pill is outlined */
  outline?: boolean;
  /** Whether the pill is disabled */
  disabled?: boolean;
  /** Callback when pressed */
  onPress?: () => void;
  /** Icon to show before label */
  icon?: ReactNode;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Pill component for tags, badges, and labels */
export const Pill = ({
  label,
  variant = "default",
  size = "medium",
  outline = false,
  disabled = false,
  onPress,
  icon,
  style,
}: PillProps) => {
  const sizeStyles = {
    small: styles.small,
    medium: styles.medium,
    large: styles.large,
  };

  const textSizeStyles = {
    small: styles.smallText,
    medium: styles.mediumText,
    large: styles.largeText,
  };

  const variantStyles = outline
    ? {
        default: styles.defaultOutline,
        primary: styles.primaryOutline,
        success: styles.successOutline,
        warning: styles.warningOutline,
        error: styles.errorOutline,
      }
    : {
        default: styles.defaultVariant,
        primary: styles.primaryVariant,
        success: styles.successVariant,
        warning: styles.warningVariant,
        error: styles.errorVariant,
      };

  const textColorStyles = outline
    ? {
        default: styles.defaultOutlineText,
        primary: styles.primaryOutlineText,
        success: styles.successOutlineText,
        warning: styles.warningOutlineText,
        error: styles.errorOutlineText,
      }
    : {
        default: styles.defaultText,
        primary: styles.primaryText,
        success: styles.successText,
        warning: styles.warningText,
        error: styles.errorText,
      };

  const Component = onPress ? Pressable : View;

  return (
    <Component
      // @ts-ignore
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      style={[
        styles.container,
        sizeStyles[size],
        variantStyles[variant],
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon}
      <Text style={[textSizeStyles[size], textColorStyles[variant]]}>
        {label}
      </Text>
    </Component>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 100,
    alignSelf: "flex-start",
  },
  small: {
    paddingVertical: 2,
    paddingHorizontal: 8,
  },
  medium: {
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  large: {
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  smallText: {
    fontSize: 10,
  },
  mediumText: {
    fontSize: 12,
  },
  largeText: {
    fontSize: 14,
  },
  defaultVariant: {
    backgroundColor: "#E5E5EA",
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
  defaultOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#8E8E93",
  },
  primaryOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#007AFF",
  },
  successOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#34C759",
  },
  warningOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#FF9500",
  },
  errorOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#FF3B30",
  },
  defaultText: {
    color: "#000000",
  },
  primaryText: {
    color: "white",
  },
  successText: {
    color: "white",
  },
  warningText: {
    color: "white",
  },
  errorText: {
    color: "white",
  },
  defaultOutlineText: {
    color: "#8E8E93",
  },
  primaryOutlineText: {
    color: "#007AFF",
  },
  successOutlineText: {
    color: "#34C759",
  },
  warningOutlineText: {
    color: "#FF9500",
  },
  errorOutlineText: {
    color: "#FF3B30",
  },
  disabled: {
    opacity: 0.5,
  },
});
