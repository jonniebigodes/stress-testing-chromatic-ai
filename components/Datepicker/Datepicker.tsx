import { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Calendar } from "../Calendar/Calendar";

export interface DatepickerProps {
  /** Selected date */
  value?: Date;
  /** Callback when date changes */
  onChange?: (date: Date) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Date format */
  format?: "short" | "long" | "numeric";
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Whether the datepicker is disabled */
  disabled?: boolean;
  /** Whether there's an error */
  error?: boolean;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Datepicker component with calendar modal */
export const Datepicker = ({
  value,
  onChange,
  placeholder = "Select date",
  format = "short",
  minDate,
  maxDate,
  disabled = false,
  error = false,
  style,
}: DatepickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [internalDate, setInternalDate] = useState<Date | undefined>();

  const selectedDate = value || internalDate;

  const formatDate = (date: Date) => {
    switch (format) {
      case "long":
        return date.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      case "numeric":
        return date.toLocaleDateString("en-US");
      case "short":
      default:
        return date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
    }
  };

  const handleDateChange = (date: Date) => {
    if (!value) {
      setInternalDate(date);
    }
    onChange?.(date);
    setIsOpen(false);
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
        disabled={disabled}
        style={[
          styles.input,
          error && styles.inputError,
          disabled && styles.inputDisabled,
        ]}
      >
        <Text
          style={[
            styles.inputText,
            !selectedDate && styles.placeholderText,
            disabled && styles.disabledText,
          ]}
        >
          {selectedDate ? formatDate(selectedDate) : placeholder}
        </Text>
        <Text style={[styles.icon, disabled && styles.disabledText]}>📅</Text>
      </Pressable>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)}>
          <View style={styles.modalContent}>
            <Calendar
              value={selectedDate}
              onChange={handleDateChange}
              minDate={minDate}
              maxDate={maxDate}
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
  input: {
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
  inputError: {
    borderColor: "#FF3B30",
  },
  inputDisabled: {
    backgroundColor: "#F5F5F5",
    opacity: 0.6,
  },
  inputText: {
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
  icon: {
    fontSize: 16,
    marginLeft: 8,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 16,
    width: "90%",
    maxWidth: 400,
  },
});
