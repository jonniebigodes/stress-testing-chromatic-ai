import { useState } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface RadioOption {
  /** Label text */
  label: string;
  /** Unique value */
  value: string;
  /** Whether this option is disabled */
  disabled?: boolean;
  /** Description text */
  description?: string;
}

export interface RadioGroupProps {
  /** Array of options */
  options: RadioOption[];
  /** Currently selected value */
  value?: string;
  /** Callback when selection changes */
  onChange?: (value: string) => void;
  /** Layout direction */
  direction?: "vertical" | "horizontal";
  /** Size variant */
  size?: "small" | "medium" | "large";
  /** Whether the entire group is disabled */
  disabled?: boolean;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** RadioGroup component for single selection */
export const RadioGroup = ({
  options,
  value,
  onChange,
  direction = "vertical",
  size = "medium",
  disabled = false,
  style,
}: RadioGroupProps) => {
  const [internalValue, setInternalValue] = useState<string | undefined>();
  const selectedValue = value !== undefined ? value : internalValue;

  const handleSelect = (optionValue: string) => {
    const option = options.find((opt) => opt.value === optionValue);
    if (disabled || option?.disabled) return;

    if (value === undefined) {
      setInternalValue(optionValue);
    }
    onChange?.(optionValue);
  };

  const sizeStyles = {
    small: { radio: 16, gap: 8, fontSize: 12 },
    medium: { radio: 20, gap: 12, fontSize: 14 },
    large: { radio: 24, gap: 16, fontSize: 16 },
  };

  const currentSize = sizeStyles[size];

  return (
    <View
      style={[
        styles.container,
        direction === "horizontal" && styles.horizontal,
        style,
      ]}
    >
      {options.map((option) => {
        const isSelected = selectedValue === option.value;
        const isDisabled = disabled || option.disabled;

        return (
          <Pressable
            key={option.value}
            onPress={() => handleSelect(option.value)}
            disabled={isDisabled}
            style={[
              styles.option,
              direction === "horizontal" && styles.optionHorizontal,
              { gap: currentSize.gap },
            ]}
          >
            <View
              style={[
                styles.radio,
                {
                  width: currentSize.radio,
                  height: currentSize.radio,
                  borderRadius: currentSize.radio / 2,
                },
                isSelected && styles.radioSelected,
                isDisabled && styles.radioDisabled,
              ]}
            >
              {isSelected && (
                <View
                  style={[
                    styles.radioInner,
                    {
                      width: currentSize.radio * 0.5,
                      height: currentSize.radio * 0.5,
                      borderRadius: (currentSize.radio * 0.5) / 2,
                    },
                    isDisabled && styles.radioInnerDisabled,
                  ]}
                />
              )}
            </View>
            <View style={styles.labelContainer}>
              <Text
                style={[
                  styles.label,
                  { fontSize: currentSize.fontSize },
                  isDisabled && styles.labelDisabled,
                ]}
              >
                {option.label}
              </Text>
              {option.description && (
                <Text
                  style={[
                    styles.description,
                    { fontSize: currentSize.fontSize - 2 },
                    isDisabled && styles.descriptionDisabled,
                  ]}
                >
                  {option.description}
                </Text>
              )}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  horizontal: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  option: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  optionHorizontal: {
    marginRight: 16,
  },
  radio: {
    borderWidth: 2,
    borderColor: "#D1D1D6",
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    borderColor: "#007AFF",
  },
  radioDisabled: {
    backgroundColor: "#F5F5F5",
    borderColor: "#E5E5EA",
  },
  radioInner: {
    backgroundColor: "#007AFF",
  },
  radioInnerDisabled: {
    backgroundColor: "#C7C7CC",
  },
  labelContainer: {
    flex: 1,
    gap: 2,
  },
  label: {
    color: "#000000",
  },
  labelDisabled: {
    color: "#C7C7CC",
  },
  description: {
    color: "#8E8E93",
  },
  descriptionDisabled: {
    color: "#E5E5EA",
  },
});
