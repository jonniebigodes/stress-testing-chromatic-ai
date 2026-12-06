import { useState } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export interface ColorPickerProps {
  /** Controlled selected color (hex string, e.g. "#FF3B30") */
  value?: string;
  /** Callback when a color is selected */
  onChange?: (color: string) => void;
  /** Custom color palette — defaults to 16 built-in colors */
  palette?: string[];
  /** Whether to show the hex input below the palette */
  showHexInput?: boolean;
  /** Layout variant */
  variant?: "grid" | "list" | "compact";
  /** Size of color swatches */
  size?: "small" | "medium" | "large";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

const DEFAULT_PALETTE = [
  "#FF3B30", "#FF9500", "#FFCC00", "#34C759",
  "#5AC8FA", "#007AFF", "#5856D6", "#FF2D55",
  "#AF52DE", "#000000", "#8E8E93", "#FFFFFF",
  "#C7C7CC", "#E5E5EA", "#FF6B6B", "#4ECDC4",
];

const HEX_REGEX = /^#[0-9A-Fa-f]{6}$/;

const SWATCH_SIZES: Record<NonNullable<ColorPickerProps["size"]>, number> = {
  small: 32,
  medium: 48,
  large: 64,
};

/** ColorPicker — palette-based color selection with optional hex input */
export const ColorPicker = ({
  value,
  onChange,
  palette = DEFAULT_PALETTE,
  showHexInput = false,
  variant = "grid",
  size = "medium",
  style,
}: ColorPickerProps) => {
  const [internalValue, setInternalValue] = useState<string>(palette[0] ?? "#007AFF");
  const [hexText, setHexText] = useState<string>(value ?? internalValue);
  const [hexError, setHexError] = useState(false);

  const selected = value !== undefined ? value : internalValue;

  const handleSelect = (color: string) => {
    if (value === undefined) setInternalValue(color);
    setHexText(color);
    setHexError(false);
    onChange?.(color);
  };

  const handleHexChange = (text: string) => {
    setHexText(text);
    const formatted = text.startsWith("#") ? text : `#${text}`;
    if (HEX_REGEX.test(formatted)) {
      setHexError(false);
      if (value === undefined) setInternalValue(formatted);
      onChange?.(formatted);
    } else {
      setHexError(true);
    }
  };

  const swatchSize = SWATCH_SIZES[size];

  const renderSwatch = (color: string, index: number) => {
    const isSelected = selected.toUpperCase() === color.toUpperCase();
    const isLight = isLightColor(color);

    return (
      <Pressable
        key={`${color}-${index}`}
        onPress={() => handleSelect(color)}
        style={[
          styles.swatch,
          {
            width: swatchSize,
            height: swatchSize,
            borderRadius: variant === "compact" ? swatchSize / 2 : 6,
            backgroundColor: color,
            borderWidth: isSelected ? 3 : 1,
            borderColor: isSelected ? "#007AFF" : "#E5E5EA",
          },
        ]}
      >
        {isSelected && (
          <Text style={[styles.checkmark, { color: isLight ? "#000000" : "#FFFFFF" }]}>
            ✓
          </Text>
        )}
      </Pressable>
    );
  };

  const renderListRow = (color: string, index: number) => {
    const isSelected = selected.toUpperCase() === color.toUpperCase();
    return (
      <Pressable
        key={`${color}-${index}`}
        onPress={() => handleSelect(color)}
        style={[styles.listRow, isSelected && styles.listRowSelected]}
      >
        <View
          style={[
            styles.listSwatch,
            {
              width: swatchSize * 0.75,
              height: swatchSize * 0.75,
              backgroundColor: color,
              borderRadius: 4,
            },
          ]}
        />
        <Text style={styles.listLabel}>{color.toUpperCase()}</Text>
        {isSelected && <Text style={styles.listCheck}>✓</Text>}
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, style]}>
      {variant === "grid" && (
        <FlatList
          data={palette}
          keyExtractor={(item, idx) => `${item}-${idx}`}
          numColumns={4}
          renderItem={({ item, index }) => renderSwatch(item, index)}
          scrollEnabled={false}
          columnWrapperStyle={styles.gridRow}
        />
      )}

      {variant === "compact" && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.compactRow}
        >
          {palette.map(renderSwatch)}
        </ScrollView>
      )}

      {variant === "list" && (
        <View>
          {palette.map(renderListRow)}
        </View>
      )}

      {showHexInput && (
        <View style={styles.hexRow}>
          <View
            style={[styles.hexPreview, { backgroundColor: selected }]}
          />
          <TextInput
            value={hexText}
            onChangeText={handleHexChange}
            placeholder="#000000"
            placeholderTextColor="#C7C7CC"
            autoCapitalize="characters"
            maxLength={7}
            style={[
              styles.hexInput,
              hexError && styles.hexInputError,
            ]}
          />
        </View>
      )}
    </View>
  );
};

function isLightColor(hex: string): boolean {
  const c = hex.replace("#", "");
  if (c.length !== 6) return false;
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 186;
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  gridRow: {
    gap: 8,
    marginBottom: 8,
  },
  swatch: {
    alignItems: "center",
    justifyContent: "center",
  },
  checkmark: {
    fontSize: 16,
    fontWeight: "700",
  },
  compactRow: {
    flexDirection: "row",
    gap: 8,
    paddingVertical: 4,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  listRowSelected: {
    backgroundColor: "#EBF4FF",
    borderRadius: 6,
  },
  listSwatch: {},
  listLabel: {
    flex: 1,
    fontSize: 13,
    color: "#000000",
    fontFamily: "monospace",
  },
  listCheck: {
    fontSize: 14,
    color: "#007AFF",
    fontWeight: "700",
  },
  hexRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  hexPreview: {
    width: 32,
    height: 32,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  hexInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D1D6",
    borderRadius: 8,
    padding: 8,
    fontSize: 14,
    color: "#000000",
  },
  hexInputError: {
    borderColor: "#FF3B30",
  },
});
