import { useEffect } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export interface SkeletonProps {
  /** Variant of the skeleton */
  variant?: "text" | "circular" | "rectangular";
  /** Width of the skeleton */
  width?: number | string;
  /** Height of the skeleton */
  height?: number | string;
  /** Animation type */
  animation?: "pulse" | "wave" | "none";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Loading skeleton placeholder */
export const Skeleton = ({
  variant = "text",
  width = "100%",
  height,
  animation = "pulse",
  style,
}: SkeletonProps) => {
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (animation === "pulse") {
      opacity.value = withRepeat(withTiming(0.5, { duration: 1000 }), -1, true);
    } else if (animation === "wave") {
      opacity.value = withRepeat(withTiming(0.3, { duration: 1500 }), -1, true);
    }
  }, [animation, opacity]);

  const animatedStyle = useAnimatedStyle(() => {
    if (animation === "none") {
      return {};
    }
    return {
      opacity: opacity.value,
    };
  });

  const variantStyle = variantStyles[variant];
  const defaultHeight =
    height || (variant === "text" ? 16 : variant === "circular" ? 40 : 100);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        variantStyle,
        {
          width,
          height: defaultHeight,
        },
        animatedStyle,
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: "#E5E5EA",
  },
});

const variantStyles = StyleSheet.create({
  text: {
    borderRadius: 4,
  },
  circular: {
    borderRadius: 9999,
    aspectRatio: 1,
  },
  rectangular: {
    borderRadius: 8,
  },
});
