import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export interface RadioProps {
  /** Is radio selected */
  selected?: boolean;
  /** Label text */
  label?: string;
  /** Is radio disabled */
  disabled?: boolean;
  /** Orientation of label and radio */
  orientation?: "vertical" | "horizontal";
  /** Size of the radio */
  size?: "small" | "medium" | "large";
  /** On change handler */
  onChange?: (selected: boolean) => void;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Radio component for selection */
export const Radio = ({
  selected = false,
  label,
  disabled = false,
  orientation = "horizontal",
  size = "medium",
  onChange,
  style,
}: RadioProps) => {
  const sizeStyle = sizeStyles[size];
  const innerSizeStyle = innerSizeStyles[size];
  const orientationStyle =
    orientation === "vertical" ? styles.vertical : styles.horizontal;
  const disabledStyle = disabled ? styles.disabled : {};

  return (
    <TouchableOpacity
      style={[styles.container, orientationStyle, style]}
      onPress={() => !disabled && onChange?.(!selected)}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <View style={[styles.radio, sizeStyle, disabledStyle]}>
        {selected && <View style={[styles.innerCircle, innerSizeStyle]} />}
      </View>
      {label && <Text style={[styles.label, disabledStyle]}>{label}</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  horizontal: {
    flexDirection: "row",
    gap: 8,
  },
  vertical: {
    flexDirection: "column",
    gap: 4,
  },
  radio: {
    borderWidth: 2,
    borderColor: "#007AFF",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
  },
  innerCircle: {
    backgroundColor: "#007AFF",
    borderRadius: 999,
  },
  label: {
    fontSize: 14,
    color: "#000000",
    flexShrink: 1,
  },
  disabled: {
    opacity: 0.4,
  },
});

const sizeStyles = StyleSheet.create({
  small: {
    width: 16,
    height: 16,
  },
  medium: {
    width: 20,
    height: 20,
  },
  large: {
    width: 24,
    height: 24,
  },
});

const innerSizeStyles = StyleSheet.create({
  small: {
    width: 8,
    height: 8,
  },
  medium: {
    width: 10,
    height: 10,
  },
  large: {
    width: 12,
    height: 12,
  },
});
