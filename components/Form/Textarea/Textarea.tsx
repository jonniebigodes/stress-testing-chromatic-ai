import { useState } from "react";
import type { StyleProp, TextInputProps, ViewStyle } from "react-native";
import { StyleSheet, Text, TextInput, View } from "react-native";

export interface TextareaProps extends Omit<TextInputProps, "multiline"> {
  /** Placeholder text */
  placeholder?: string;
  /** Current value */
  value?: string;
  /** Callback when value changes */
  onChangeText?: (text: string) => void;
  /** Whether the textarea is disabled */
  disabled?: boolean;
  /** Whether the textarea has an error */
  error?: boolean;
  /** Number of visible rows */
  rows?: number;
  /** Maximum character count */
  maxLength?: number;
  /** Show character counter */
  showCounter?: boolean;
  /** Resize behavior */
  resize?: "none" | "vertical" | "both";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Textarea component for multi-line text input */
export const Textarea = ({
  placeholder,
  value,
  onChangeText,
  disabled = false,
  error = false,
  rows = 4,
  maxLength,
  showCounter = false,
  resize = "vertical",
  style,
  ...rest
}: TextareaProps) => {
  const [internalValue, setInternalValue] = useState("");
  const textValue = value !== undefined ? value : internalValue;

  const handleChange = (text: string) => {
    if (maxLength && text.length > maxLength) {
      return;
    }
    if (value === undefined) {
      setInternalValue(text);
    }
    onChangeText?.(text);
  };

  const rowHeight = 20;
  const minHeight = rows * rowHeight + 24;

  return (
    <View style={[styles.container, style]}>
      <TextInput
        style={[
          styles.textarea,
          { minHeight },
          error && styles.error,
          disabled && styles.disabled,
        ]}
        placeholder={placeholder}
        value={textValue}
        onChangeText={handleChange}
        editable={!disabled}
        multiline
        textAlignVertical="top"
        {...rest}
      />
      {showCounter && (
        <Text style={styles.counter}>
          {textValue.length}
          {maxLength ? ` / ${maxLength}` : ""}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  textarea: {
    borderWidth: 1,
    borderColor: "#D1D1D6",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#000000",
    backgroundColor: "white",
  },
  error: {
    borderColor: "#FF3B30",
  },
  disabled: {
    backgroundColor: "#F5F5F5",
    color: "#C7C7CC",
  },
  counter: {
    fontSize: 12,
    color: "#8E8E93",
    textAlign: "right",
    marginTop: 4,
  },
});
