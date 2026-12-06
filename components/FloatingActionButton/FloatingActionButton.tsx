import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text } from "react-native";

export interface FloatingActionButtonProps {
  /** Callback when the button is pressed */
  onPress: () => void;
  /** Icon character or emoji (defaults to "+") */
  icon?: string;
  /** Label text — displayed inline when extended=true */
  label?: string;
  /** Color variant */
  variant?: "primary" | "secondary" | "success" | "error";
  /** Size of the button */
  size?: "small" | "medium" | "large";
  /** Position within a relatively/absolutely positioned parent */
  position?: "bottom-right" | "bottom-left" | "bottom-center" | "top-right" | "top-left";
  /** Extended pill mode — shows icon + label horizontally */
  extended?: boolean;
  /** Whether the button is disabled */
  disabled?: boolean;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** FloatingActionButton (FAB) — circular primary-action button that floats above content */
export const FloatingActionButton = ({
  onPress,
  icon = "+",
  label,
  variant = "primary",
  size = "medium",
  position,
  extended = false,
  disabled = false,
  style,
}: FloatingActionButtonProps) => {
  const sizeStyle = sizeStyles[size];
  const variantStyle = variantStyles[variant];
  const positionStyle = position ? positionStyles[position] : undefined;
  const iconFontSize = ICON_SIZE[size];

  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        sizeStyle,
        variantStyle,
        extended && styles.extended,
        positionStyle,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.icon, { fontSize: iconFontSize }]}>{icon}</Text>
      {extended && label != null && (
        <Text style={[styles.label, { fontSize: iconFontSize * 0.65 }]}>{label}</Text>
      )}
    </Pressable>
  );
};

const ICON_SIZE: Record<NonNullable<FloatingActionButtonProps["size"]>, number> = {
  small: 18,
  medium: 24,
  large: 30,
};

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  extended: {
    borderRadius: 28,
    paddingHorizontal: 20,
  },
  icon: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  label: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  disabled: {
    opacity: 0.45,
  },
  pressed: {
    opacity: 0.8,
  },
});

const sizeStyles = StyleSheet.create({
  small: { width: 40, height: 40, borderRadius: 20 },
  medium: { width: 56, height: 56, borderRadius: 28 },
  large: { width: 72, height: 72, borderRadius: 36 },
});

const variantStyles = StyleSheet.create({
  primary: { backgroundColor: "#007AFF" },
  secondary: { backgroundColor: "#8E8E93" },
  success: { backgroundColor: "#34C759" },
  error: { backgroundColor: "#FF3B30" },
});

const positionStyles = StyleSheet.create({
  "bottom-right": { position: "absolute", bottom: 24, right: 24 },
  "bottom-left": { position: "absolute", bottom: 24, left: 24 },
  "bottom-center": { position: "absolute", bottom: 24, alignSelf: "center" },
  "top-right": { position: "absolute", top: 24, right: 24 },
  "top-left": { position: "absolute", top: 24, left: 24 },
});

// Suppress TypeScript index warnings for dynamic position key access
const _positionCheck: Record<string, object> = positionStyles;
void _positionCheck;
