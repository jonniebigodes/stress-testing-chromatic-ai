import { useRef, useState } from "react";
import type { StyleProp, TextInput as TextInputType, ViewStyle } from "react-native";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { Chip } from "../Chip/Chip";

export interface ChipInputProps {
  /** Controlled list of chip values */
  value?: string[];
  /** Callback when chips change */
  onChange?: (chips: string[]) => void;
  /** Placeholder text for the text input */
  placeholder?: string;
  /** Maximum number of chips allowed */
  maxChips?: number;
  /** Visual variant */
  variant?: "default" | "outlined";
  /** Size */
  size?: "small" | "medium" | "large";
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Whether the input has a validation error */
  error?: boolean;
  /** Label displayed above the input */
  label?: string;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** ChipInput — tag / multi-select input that renders chips inline */
export const ChipInput = ({
  value,
  onChange,
  placeholder = "Add a tag…",
  maxChips,
  variant = "default",
  size = "medium",
  disabled = false,
  error = false,
  label,
  style,
}: ChipInputProps) => {
  const [internalChips, setInternalChips] = useState<string[]>([]);
  const [inputText, setInputText] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInputType>(null);

  const chips = value !== undefined ? value : internalChips;
  const isMaxReached = maxChips != null && chips.length >= maxChips;

  const updateChips = (next: string[]) => {
    if (value === undefined) setInternalChips(next);
    onChange?.(next);
  };

  const addChip = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isMaxReached || chips.includes(trimmed)) {
      setInputText("");
      return;
    }
    updateChips([...chips, trimmed]);
    setInputText("");
  };

  const removeChip = (index: number) => {
    updateChips(chips.filter((_, i) => i !== index));
  };

  const borderColor = error
    ? "#FF3B30"
    : isFocused
    ? "#007AFF"
    : "#D1D1D6";

  const inputFontSize = INPUT_FONT_SIZES[size];
  const chipSize = (size === "large" ? "medium" : "small") as "small" | "medium";

  return (
    <View style={[styles.wrapper, style]}>
      {label != null && (
        <Text style={styles.label}>{label}</Text>
      )}
      <View
        style={[
          styles.container,
          variantStyles[variant],
          { borderColor },
          disabled && styles.containerDisabled,
        ]}
      >
        <View style={styles.inner}>
          {chips.map((chip, index) => (
            <Chip
              key={`${chip}-${index}`}
              label={chip}
              size={chipSize}
              variant="filled"
              color="primary"
              removable={!disabled}
              onRemove={() => removeChip(index)}
              disabled={disabled}
            />
          ))}
          {!isMaxReached && (
            <TextInput
              ref={inputRef}
              style={[styles.input, { fontSize: inputFontSize }]}
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={() => addChip(inputText)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => {
                setIsFocused(false);
                if (inputText.trim()) addChip(inputText);
              }}
              placeholder={chips.length === 0 ? placeholder : ""}
              placeholderTextColor="#C7C7CC"
              returnKeyType="done"
              editable={!disabled}
              blurOnSubmit={false}
            />
          )}
          {isMaxReached && chips.length > 0 && (
            <Text style={styles.maxReachedText}>Max reached</Text>
          )}
        </View>
      </View>
      {error && (
        <Text style={styles.errorText}>Please review your entries</Text>
      )}
    </View>
  );
};

const INPUT_FONT_SIZES: Record<NonNullable<ChipInputProps["size"]>, number> = {
  small: 12,
  medium: 14,
  large: 16,
};

const styles = StyleSheet.create({
  wrapper: {
    gap: 4,
  },
  label: {
    fontSize: 14,
    color: "#3C3C43",
  },
  container: {
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    minHeight: 44,
  },
  inner: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 6,
    padding: 8,
  },
  containerDisabled: {
    backgroundColor: "#F5F5F5",
  },
  input: {
    flex: 1,
    minWidth: 80,
    color: "#000000",
    paddingVertical: 4,
  },
  maxReachedText: {
    fontSize: 12,
    color: "#C7C7CC",
    fontStyle: "italic",
  },
  errorText: {
    fontSize: 12,
    color: "#FF3B30",
  },
});

const variantStyles = StyleSheet.create({
  default: {
    borderWidth: 1,
    borderColor: "#D1D1D6",
  },
  outlined: {
    borderWidth: 2,
    borderColor: "#D1D1D6",
  },
});
