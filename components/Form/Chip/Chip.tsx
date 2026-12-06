import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface ChipProps {
  /** Text label */
  label: string;
  /** Visual style variant */
  variant?: "default" | "outlined" | "filled";
  /** Size of the chip */
  size?: "small" | "medium" | "large";
  /** Semantic color */
  color?: "primary" | "success" | "warning" | "error" | "info" | "neutral";
  /** Whether the chip is in a selected state */
  selected?: boolean;
  /** Whether the chip is disabled */
  disabled?: boolean;
  /** Whether to show a remove (✕) button */
  removable?: boolean;
  /** Callback when the chip body is pressed */
  onPress?: () => void;
  /** Callback when the remove button is pressed */
  onRemove?: () => void;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Chip component for tags, filters, and multi-select scenarios */
export const Chip = ({
  label,
  variant = "default",
  size = "medium",
  color = "neutral",
  selected = false,
  disabled = false,
  removable = false,
  onPress,
  onRemove,
  style,
}: ChipProps) => {
  const sizeStyle = sizeStyles[size];
  const textSize = textSizeStyles[size];
  const baseVariant = variantColorStyles[variant][color];
  const baseText = variantTextStyles[variant][color];

  const Container = onPress ? Pressable : View;

  return (
    <Container
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      style={[
        styles.container,
        sizeStyle,
        baseVariant,
        selected && selectedOverlayStyles[variant][color],
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          textSize,
          baseText,
          selected && selectedTextStyles[variant][color],
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
      {removable && (
        <Pressable
          onPress={disabled ? undefined : onRemove}
          disabled={disabled}
          hitSlop={{ top: 8, bottom: 8, left: 4, right: 8 }}
          style={styles.removeButton}
        >
          <Text style={[styles.removeText, baseText, selected && selectedTextStyles[variant][color]]}>
            ✕
          </Text>
        </Pressable>
      )}
    </Container>
  );
};

const COLOR_MAP = {
  primary: "#007AFF",
  success: "#34C759",
  warning: "#FF9500",
  error: "#FF3B30",
  info: "#5AC8FA",
  neutral: "#8E8E93",
};

const BG_TINT_MAP = {
  primary: "#EBF4FF",
  success: "#EDFAF1",
  warning: "#FFF4E5",
  error: "#FFF0EF",
  info: "#EAF8FF",
  neutral: "#F5F5F5",
};

type ColorKey = keyof typeof COLOR_MAP;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    borderRadius: 999,
    gap: 4,
  },
  label: {
    fontWeight: "500",
  },
  removeButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  removeText: {
    fontSize: 10,
    fontWeight: "600",
  },
  disabled: {
    opacity: 0.45,
  },
});

const sizeStyles = StyleSheet.create({
  small: { paddingVertical: 3, paddingHorizontal: 10 },
  medium: { paddingVertical: 5, paddingHorizontal: 12 },
  large: { paddingVertical: 7, paddingHorizontal: 16 },
});

const textSizeStyles = StyleSheet.create({
  small: { fontSize: 11 },
  medium: { fontSize: 13 },
  large: { fontSize: 15 },
});

// Build variant × color style tables
function buildVariantColorStyles() {
  const colors = Object.keys(COLOR_MAP) as ColorKey[];
  const defaultStyles: Record<ColorKey, object> = {} as Record<ColorKey, object>;
  const outlinedStyles: Record<ColorKey, object> = {} as Record<ColorKey, object>;
  const filledStyles: Record<ColorKey, object> = {} as Record<ColorKey, object>;

  for (const c of colors) {
    defaultStyles[c] = StyleSheet.create({ s: { backgroundColor: BG_TINT_MAP[c] } }).s;
    outlinedStyles[c] = StyleSheet.create({ s: { backgroundColor: "transparent", borderWidth: 1.5, borderColor: COLOR_MAP[c] } }).s;
    filledStyles[c] = StyleSheet.create({ s: { backgroundColor: COLOR_MAP[c] } }).s;
  }
  return { default: defaultStyles, outlined: outlinedStyles, filled: filledStyles };
}

function buildVariantTextStyles() {
  const colors = Object.keys(COLOR_MAP) as ColorKey[];
  const defaultStyles: Record<ColorKey, object> = {} as Record<ColorKey, object>;
  const outlinedStyles: Record<ColorKey, object> = {} as Record<ColorKey, object>;
  const filledStyles: Record<ColorKey, object> = {} as Record<ColorKey, object>;

  for (const c of colors) {
    defaultStyles[c] = StyleSheet.create({ s: { color: COLOR_MAP[c] } }).s;
    outlinedStyles[c] = StyleSheet.create({ s: { color: COLOR_MAP[c] } }).s;
    filledStyles[c] = StyleSheet.create({ s: { color: "#FFFFFF" } }).s;
  }
  return { default: defaultStyles, outlined: outlinedStyles, filled: filledStyles };
}

function buildSelectedOverlayStyles() {
  const colors = Object.keys(COLOR_MAP) as ColorKey[];
  const defaultStyles: Record<ColorKey, object> = {} as Record<ColorKey, object>;
  const outlinedStyles: Record<ColorKey, object> = {} as Record<ColorKey, object>;
  const filledStyles: Record<ColorKey, object> = {} as Record<ColorKey, object>;

  for (const c of colors) {
    defaultStyles[c] = StyleSheet.create({ s: { backgroundColor: COLOR_MAP[c] } }).s;
    outlinedStyles[c] = StyleSheet.create({ s: { backgroundColor: COLOR_MAP[c] } }).s;
    filledStyles[c] = StyleSheet.create({ s: { opacity: 0.85 } }).s;
  }
  return { default: defaultStyles, outlined: outlinedStyles, filled: filledStyles };
}

function buildSelectedTextStyles() {
  const colors = Object.keys(COLOR_MAP) as ColorKey[];
  const result: Record<ColorKey, object> = {} as Record<ColorKey, object>;
  for (const c of colors) {
    result[c] = StyleSheet.create({ s: { color: "#FFFFFF" } }).s;
  }
  return {
    default: result,
    outlined: result,
    filled: result,
  };
}

const variantColorStyles = buildVariantColorStyles();
const variantTextStyles = buildVariantTextStyles();
const selectedOverlayStyles = buildSelectedOverlayStyles();
const selectedTextStyles = buildSelectedTextStyles();
