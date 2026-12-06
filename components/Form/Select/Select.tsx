import { useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

export interface SelectOption {
  /** Label to display */
  label: string;
  /** Unique value */
  value: string;
  /** Whether this option is disabled */
  disabled?: boolean;
}

export interface SelectProps {
  /** Array of options */
  options: SelectOption[];
  /** Current selected value */
  value?: string;
  /** Callback when value changes */
  onChange?: (value: string) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Whether the select is disabled */
  disabled?: boolean;
  /** Whether there's an error */
  error?: boolean;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Select component for dropdown selection */
export const Select = ({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  disabled = false,
  error = false,
  style,
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);

  const handleSelect = (optionValue: string) => {
    const option = options.find((opt) => opt.value === optionValue);
    if (!option?.disabled) {
      onChange?.(optionValue);
      setIsOpen(false);
    }
  };

  const handleOpen = () => {
    if (!disabled) {
      setIsOpen(true);
    }
  };

  return (
    <View style={[styles.container, style]}>
      <Pressable
        onPress={handleOpen}
        style={[
          styles.trigger,
          error && styles.errorTrigger,
          disabled && styles.disabledTrigger,
        ]}
        disabled={disabled}
      >
        <Text
          style={[
            styles.triggerText,
            !selectedOption && styles.placeholderText,
            disabled && styles.disabledText,
          ]}
        >
          {selectedOption?.label || placeholder}
        </Text>
        <Text style={[styles.arrow, disabled && styles.disabledText]}>▼</Text>
      </Pressable>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)}>
          <View style={styles.dropdown}>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              style={styles.list}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => handleSelect(item.value)}
                  style={({ pressed }) => [
                    styles.option,
                    item.value === value && styles.selectedOption,
                    item.disabled && styles.disabledOption,
                    pressed && !item.disabled && styles.pressedOption,
                  ]}
                  disabled={item.disabled}
                >
                  <Text
                    style={[
                      styles.optionText,
                      item.value === value && styles.selectedOptionText,
                      item.disabled && styles.disabledOptionText,
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#D1D1D6",
    borderRadius: 8,
    backgroundColor: "white",
  },
  errorTrigger: {
    borderColor: "#FF3B30",
  },
  disabledTrigger: {
    backgroundColor: "#F5F5F5",
    opacity: 0.6,
  },
  triggerText: {
    fontSize: 14,
    color: "#000000",
    flex: 1,
  },
  placeholderText: {
    color: "#8E8E93",
  },
  disabledText: {
    color: "#C7C7CC",
  },
  arrow: {
    fontSize: 10,
    color: "#8E8E93",
    marginLeft: 8,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  dropdown: {
    backgroundColor: "white",
    borderRadius: 8,
    width: "85%",
    maxWidth: 400,
    maxHeight: 400,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  list: {
    maxHeight: 300,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  selectedOption: {
    backgroundColor: "#F0F9FF",
  },
  disabledOption: {
    opacity: 0.5,
  },
  pressedOption: {
    backgroundColor: "#F5F5F5",
  },
  optionText: {
    fontSize: 14,
    color: "#000000",
  },
  selectedOptionText: {
    color: "#007AFF",
    fontWeight: "600",
  },
  disabledOptionText: {
    color: "#C7C7CC",
  },
});
