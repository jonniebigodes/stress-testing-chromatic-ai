import { useState } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface ToggleProps {
  /** Whether the toggle is on */
  value?: boolean;
  /** Callback when toggle changes */
  onChange?: (value: boolean) => void;
  /** Label text */
  label?: string;
  /** Whether the toggle is disabled */
  disabled?: boolean;
  /** Size variant */
  size?: "small" | "medium" | "large";
  /** Color variant when on */
  variant?: "primary" | "success" | "warning" | "error";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Toggle component for boolean values with labels */
export const Toggle = ({
  value = false,
  onChange,
  label,
  disabled = false,
  size = "medium",
  variant = "primary",
  style,
}: ToggleProps) => {
  const [internalValue, setInternalValue] = useState(false);
  const isOn = value !== undefined ? value : internalValue;

  const handlePress = () => {
    if (disabled) return;
    const newValue = !isOn;
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  const sizeStyles = {
    small: { width: 36, height: 20, thumb: 16, padding: 2 },
    medium: { width: 48, height: 28, thumb: 24, padding: 2 },
    large: { width: 60, height: 34, thumb: 30, padding: 2 },
  };

  const variantColors = {
    primary: "#007AFF",
    success: "#34C759",
    warning: "#FF9500",
    error: "#FF3B30",
  };

  const currentSize = sizeStyles[size];
  const color = isOn ? variantColors[variant] : "#E5E5EA";

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={[styles.container, style]}
    >
      <View
        style={[
          styles.track,
          {
            width: currentSize.width,
            height: currentSize.height,
            backgroundColor: color,
          },
          disabled && styles.disabled,
        ]}
      >
        <View
          style={[
            styles.thumb,
            {
              width: currentSize.thumb,
              height: currentSize.thumb,
              transform: [
                {
                  translateX: isOn
                    ? currentSize.width -
                      currentSize.thumb -
                      currentSize.padding * 2
                    : 0,
                },
              ],
            },
          ]}
        />
      </View>
      {label && (
        <Text style={[styles.label, disabled && styles.labelDisabled]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  track: {
    borderRadius: 100,
    padding: 2,
    justifyContent: "center",
  },
  thumb: {
    backgroundColor: "white",
    borderRadius: 100,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  label: {
    fontSize: 14,
    color: "#000000",
  },
  labelDisabled: {
    color: "#C7C7CC",
  },
  disabled: {
    opacity: 0.5,
  },
});
