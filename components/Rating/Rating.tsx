import { useState } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface RatingProps {
  /** Current rating value (0 = no selection, 1–5) */
  value?: number;
  /** Called when the user selects a star */
  onChange?: (value: number) => void;
  /** Size of the stars */
  size?: "small" | "medium" | "large";
  /** Color variant applied to filled stars */
  variant?: "default" | "success" | "warning" | "error";
  /** Disables interaction and dims the stars */
  disabled?: boolean;
  /** Makes the rating display-only without the dimming of disabled */
  readOnly?: boolean;
  /** Shows a numeric label next to the stars (e.g. "3 / 5") */
  showLabel?: boolean;
  /** Custom container style */
  style?: StyleProp<ViewStyle>;
}

const STAR_COUNT = 5;

const filledColors: Record<NonNullable<RatingProps["variant"]>, string> = {
  default: "#FFB800",
  success: "#34C759",
  warning: "#FF9500",
  error: "#FF3B30",
};

const sizeFontSize: Record<NonNullable<RatingProps["size"]>, number> = {
  small: 20,
  medium: 30,
  large: 42,
};

const sizeGap: Record<NonNullable<RatingProps["size"]>, number> = {
  small: 2,
  medium: 4,
  large: 6,
};

const sizeLabelFontSize: Record<NonNullable<RatingProps["size"]>, number> = {
  small: 11,
  medium: 14,
  large: 18,
};

/** A 1–5 star rating component */
export const Rating = ({
  value = 0,
  onChange,
  size = "medium",
  variant = "default",
  disabled = false,
  readOnly = false,
  showLabel = false,
  style,
}: RatingProps) => {
  const [hovered, setHovered] = useState<number | null>(null);

  const interactive = !disabled && !readOnly;
  const displayValue = hovered !== null ? hovered : value;
  const filledColor = filledColors[variant];
  const fontSize = sizeFontSize[size];
  const gap = sizeGap[size];
  const labelFontSize = sizeLabelFontSize[size];

  const handlePress = (star: number) => {
    if (interactive) {
      onChange?.(star);
    }
  };

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.stars, { gap }]}>
        {Array.from({ length: STAR_COUNT }, (_, i) => {
          const star = i + 1;
          const filled = displayValue >= star;

          return (
            <Pressable
              key={star}
              onPress={() => handlePress(star)}
              onPressIn={() => interactive && setHovered(star)}
              onPressOut={() => interactive && setHovered(null)}
              disabled={!interactive}
              accessibilityRole="button"
              accessibilityLabel={`Rate ${star} out of ${STAR_COUNT}`}
              accessibilityState={{ disabled: !interactive }}
            >
              <Text
                style={[
                  styles.star,
                  { fontSize },
                  filled
                    ? { color: filledColor }
                    : styles.starEmpty,
                  disabled && styles.starDisabled,
                ]}
              >
                ★
              </Text>
            </Pressable>
          );
        })}
      </View>

      {showLabel && (
        <Text
          style={[
            styles.label,
            { fontSize: labelFontSize },
            disabled && styles.labelDisabled,
          ]}
        >
          {value} / {STAR_COUNT}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stars: {
    flexDirection: "row",
    alignItems: "center",
  },
  star: {
    color: "#FFB800",
  },
  starEmpty: {
    color: "#D1D1D6",
  },
  starDisabled: {
    opacity: 0.4,
  },
  label: {
    color: "#3C3C43",
    fontWeight: "500",
  },
  labelDisabled: {
    color: "#8E8E93",
  },
});
