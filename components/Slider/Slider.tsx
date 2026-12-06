import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

export interface SliderProps {
  /** Current value */
  value?: number;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Label text */
  label?: string;
  /** Orientation of the slider */
  orientation?: "vertical" | "horizontal";
  /** Size of the slider */
  size?: "small" | "medium" | "large";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Slider component for value selection */
export const Slider = ({
  value = 50,
  min = 0,
  max = 100,
  label,
  orientation = "horizontal",
  size = "medium",
  style,
}: SliderProps) => {
  const percentage = ((value - min) / (max - min)) * 100;
  const thumbSizeStyle = thumbSizeStyles[size];
  const orientationStyle =
    orientation === "vertical" ? styles.vertical : styles.horizontal;
  const trackOrientationStyle =
    orientation === "vertical" ? styles.trackVertical : styles.trackHorizontal;
  const trackSizeStyle =
    orientation === "vertical"
      ? verticalSizeStyles[size]
      : horizontalSizeStyles[size];

  // Get track and thumb dimensions based on size
  const trackDimension = size === "small" ? 150 : size === "large" ? 250 : 200;
  const thumbDimension = size === "small" ? 16 : size === "large" ? 24 : 20;

  // Calculate thumb position
  const thumbOffset = (trackDimension * percentage) / 100 - thumbDimension / 2;

  const thumbPositionStyle =
    orientation === "vertical"
      ? { top: thumbOffset, left: -(thumbDimension / 2) + 2 }
      : { left: thumbOffset, top: -(thumbDimension / 2) + 2 };

  return (
    <View style={[styles.container, orientationStyle, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.trackWrapper]}>
        <View style={[styles.track, trackOrientationStyle, trackSizeStyle]}>
          <View style={[styles.fillContainer, { flex: percentage }]}>
            <View style={styles.fill} />
          </View>
          <View style={{ flex: 100 - percentage }} />
        </View>
        <View style={[styles.thumb, thumbSizeStyle, thumbPositionStyle]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  horizontal: {
    flexDirection: "column",
  },
  vertical: {
    flexDirection: "row",
    alignItems: "center",
  },
  trackWrapper: {
    position: "relative",
  },
  track: {
    backgroundColor: "#E5E5EA",
    borderRadius: 999,
    overflow: "hidden",
  },
  trackHorizontal: {
    height: 4,
    flexDirection: "row",
  },
  trackVertical: {
    width: 4,
    flexDirection: "column",
  },
  fillContainer: {
    overflow: "hidden",
  },
  fill: {
    backgroundColor: "#007AFF",
    height: "100%",
    width: "100%",
  },
  thumb: {
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    borderWidth: 2,
    borderColor: "#007AFF",
    position: "absolute",
  },
  label: {
    fontSize: 14,
    color: "#000000",
    flexShrink: 1,
  },
});

const horizontalSizeStyles = StyleSheet.create({
  small: {
    width: 150,
  },
  medium: {
    width: 200,
  },
  large: {
    width: 250,
  },
});

const verticalSizeStyles = StyleSheet.create({
  small: {
    height: 150,
  },
  medium: {
    height: 200,
  },
  large: {
    height: 250,
  },
});

const thumbSizeStyles = StyleSheet.create({
  small: {
    width: 16,
    height: 16,
  },
  medium: {
    width: 20,
    height: 20,
  },
  large: {
    width: 24,
    height: 24,
  },
});
