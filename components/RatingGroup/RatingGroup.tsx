import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface RatingGroupProps {
  /** Maximum rating value */
  max?: number;
  /** Current rating value */
  value?: number;
  /** Callback when rating changes */
  onChange?: (rating: number) => void;
  /** Size of the stars */
  size?: "small" | "medium" | "large";
  /** Whether the rating is disabled */
  disabled?: boolean;
  /** Whether to allow half ratings */
  allowHalf?: boolean;
  /** Custom icon (default: star) */
  icon?: string;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** RatingGroup component for star ratings */
export const RatingGroup = ({
  max = 5,
  value = 0,
  onChange,
  size = "medium",
  disabled = false,
  allowHalf = false,
  icon = "★",
  style,
}: RatingGroupProps) => {
  const displayValue = value;

  const sizeStyles = {
    small: { fontSize: 20, gap: 4 },
    medium: { fontSize: 32, gap: 8 },
    large: { fontSize: 44, gap: 12 },
  };

  const currentSize = sizeStyles[size];

  const handlePress = (rating: number) => {
    if (!disabled) {
      onChange?.(rating);
    }
  };

  return (
    <View style={[styles.container, { gap: currentSize.gap }, style]}>
      {Array.from({ length: max }).map((_, index) => {
        const rating = index + 1;
        const isFilled = displayValue >= rating;
        const isHalfFilled =
          allowHalf && displayValue >= rating - 0.5 && displayValue < rating;

        return (
          <Pressable
            key={index}
            onPress={() => handlePress(rating)}
            disabled={disabled}
            style={styles.star}
          >
            <Text
              style={[
                styles.starText,
                { fontSize: currentSize.fontSize },
                isFilled && styles.starFilled,
                isHalfFilled && styles.starHalfFilled,
                disabled && styles.starDisabled,
              ]}
            >
              {icon}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  star: {
    padding: 2,
  },
  starText: {
    color: "#E5E5EA",
  },
  starFilled: {
    color: "#FFB800",
  },
  starHalfFilled: {
    color: "#FFB800",
    opacity: 0.5,
  },
  starDisabled: {
    opacity: 0.5,
  },
});
