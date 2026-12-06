import { useEffect } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export interface ToastProps {
  /** The notification message */
  message: string;
  /** Whether the toast is visible */
  visible: boolean;
  /** Visual variant */
  variant?: "default" | "success" | "warning" | "error" | "info";
  /** Auto-dismiss duration in milliseconds (0 = no auto-dismiss) */
  duration?: number;
  /** Vertical position */
  position?: "top" | "bottom";
  /** Callback when the toast is dismissed */
  onDismiss?: () => void;
  /** Optional bold title above the message */
  title?: string;
  /** Whether to show the built-in variant icon */
  showIcon?: boolean;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

const VARIANT_BACKGROUNDS: Record<NonNullable<ToastProps["variant"]>, string> = {
  default: "#000000",
  success: "#34C759",
  warning: "#FF9500",
  error: "#FF3B30",
  info: "#5AC8FA",
};

const VARIANT_ICONS: Record<NonNullable<ToastProps["variant"]>, string> = {
  default: "ℹ",
  success: "✓",
  warning: "⚠",
  error: "✕",
  info: "ℹ",
};

/** Toast — temporary notification message with auto-dismiss */
export const Toast = ({
  message,
  visible,
  variant = "default",
  duration = 3000,
  position = "bottom",
  onDismiss,
  title,
  showIcon = true,
  style,
}: ToastProps) => {
  const translateY = useSharedValue(position === "top" ? -80 : 80);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = withTiming(0, { duration: 300 });
      opacity.value = withTiming(1, { duration: 300 });

      if (duration > 0) {
        const timer = setTimeout(() => {
          opacity.value = withTiming(0, { duration: 150 });
          translateY.value = withTiming(
            position === "top" ? -80 : 80,
            { duration: 150 }
          );
          setTimeout(() => onDismiss?.(), 150);
        }, duration);
        return () => clearTimeout(timer);
      }
    } else {
      translateY.value = withTiming(position === "top" ? -80 : 80, { duration: 150 });
      opacity.value = withTiming(0, { duration: 150 });
    }
  }, [duration, onDismiss, opacity, position, translateY, visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  if (!visible) return null;

  const bgColor = VARIANT_BACKGROUNDS[variant];

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: bgColor },
        animatedStyle,
        style,
      ]}
    >
      {showIcon && (
        <Text style={styles.icon}>{VARIANT_ICONS[variant]}</Text>
      )}
      <View style={styles.textContainer}>
        {title != null && <Text style={styles.title}>{title}</Text>}
        <Text style={styles.message}>{message}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  icon: {
    fontSize: 18,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  textContainer: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  message: {
    fontSize: 14,
    color: "#FFFFFF",
    lineHeight: 20,
  },
});
