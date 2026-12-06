import { useState } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export interface SearchBarProps {
  /** Controlled search value */
  value?: string;
  /** Callback when search text changes */
  onChange?: (text: string) => void;
  /** Callback when search is submitted */
  onSearch?: (text: string) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Whether a search is in progress */
  loading?: boolean;
  /** Whether the search bar is disabled */
  disabled?: boolean;
  /** Layout variant */
  variant?: "default" | "rounded" | "minimal";
  /** Size */
  size?: "small" | "medium" | "large";
  /** Show cancel button outside the input */
  showCancel?: boolean;
  /** Callback when cancel is pressed */
  onCancel?: () => void;
  /** Auto-focus on mount */
  autoFocus?: boolean;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

const FONT_SIZES: Record<NonNullable<SearchBarProps["size"]>, number> = {
  small: 13,
  medium: 15,
  large: 17,
};

const HEIGHTS: Record<NonNullable<SearchBarProps["size"]>, number> = {
  small: 36,
  medium: 44,
  large: 52,
};

/** SearchBar — text input with search icon, clear button, and cancel action */
export const SearchBar = ({
  value,
  onChange,
  onSearch,
  placeholder = "Search…",
  loading = false,
  disabled = false,
  variant = "default",
  size = "medium",
  showCancel = false,
  onCancel,
  autoFocus = false,
  style,
}: SearchBarProps) => {
  const [internalValue, setInternalValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const text = value !== undefined ? value : internalValue;

  const handleChange = (t: string) => {
    if (value === undefined) setInternalValue(t);
    onChange?.(t);
  };

  const handleClear = () => {
    if (value === undefined) setInternalValue("");
    onChange?.("");
  };

  const handleCancel = () => {
    handleClear();
    onCancel?.();
  };

  const fontSize = FONT_SIZES[size];
  const height = HEIGHTS[size];

  const borderColor = isFocused ? "#007AFF" : "#D1D1D6";

  return (
    <View style={[styles.wrapper, style]}>
      <View style={[styles.inputRow, variantStyles[variant], { height, borderColor }, disabled && styles.disabled]}>
        {/* Search icon */}
        <Text style={[styles.searchIcon, { fontSize }]}>🔍</Text>

        {/* Text input */}
        <TextInput
          style={[styles.input, { fontSize }]}
          value={text}
          onChangeText={handleChange}
          onSubmitEditing={() => onSearch?.(text)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          placeholderTextColor="#C7C7CC"
          returnKeyType="search"
          editable={!disabled}
          autoFocus={autoFocus}
          autoCapitalize="none"
          autoCorrect={false}
        />

        {/* Right element: spinner | clear button | nothing */}
        {loading ? (
          <ActivityIndicator size="small" color="#8E8E93" style={styles.rightIcon} />
        ) : text.length > 0 ? (
          <Pressable onPress={handleClear} style={styles.clearButton} hitSlop={8}>
            <View style={styles.clearCircle}>
              <Text style={styles.clearText}>✕</Text>
            </View>
          </Pressable>
        ) : null}
      </View>

      {showCancel && (
        <Pressable onPress={handleCancel} style={styles.cancelButton}>
          <Text style={[styles.cancelText, { fontSize }]}>Cancel</Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  inputRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 8,
    backgroundColor: "#F5F5F5",
  },
  disabled: {
    opacity: 0.5,
  },
  searchIcon: {
    color: "#8E8E93",
  },
  input: {
    flex: 1,
    color: "#000000",
    paddingVertical: 0,
  },
  rightIcon: {
    marginLeft: 4,
  },
  clearButton: {
    marginLeft: 4,
  },
  clearCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#C7C7CC",
    alignItems: "center",
    justifyContent: "center",
  },
  clearText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  cancelButton: {
    paddingVertical: 4,
    paddingLeft: 4,
  },
  cancelText: {
    color: "#007AFF",
  },
});

const variantStyles = StyleSheet.create({
  default: {
    borderWidth: 1,
    borderRadius: 8,
  },
  rounded: {
    borderWidth: 1,
    borderRadius: 22,
  },
  minimal: {
    borderBottomWidth: 1,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    borderRadius: 0,
    backgroundColor: "transparent",
  },
});
