import { useEffect } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export interface SnackbarProps {
  /** The notification message */
  message: string;
  /** Whether the snackbar is visible */
  visible: boolean;
  /** Label for the inline action button */
  actionLabel?: string;
  /** Callback when action button is pressed */
  onAction?: () => void;
  /** Callback when the snackbar auto-dismisses */
  onDismiss?: () => void;
  /** Auto-dismiss duration in milliseconds (0 = no auto-dismiss) */
  duration?: number;
  /** Visual variant */
  variant?: "default" | "success" | "error" | "warning";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

const VARIANT_BACKGROUNDS: Record<NonNullable<SnackbarProps["variant"]>, string> = {
  default: "#323232",
  success: "#34C759",
  error: "#FF3B30",
  warning: "#FF9500",
};

/** Snackbar — brief inline notification anchored to the bottom with optional action */
export const Snackbar = ({
  message,
  visible,
  actionLabel,
  onAction,
  onDismiss,
  duration = 4000,
  variant = "default",
  style,
}: SnackbarProps) => {
  const translateY = useSharedValue(80);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = withTiming(0, { duration: 300 });
      opacity.value = withTiming(1, { duration: 300 });

      if (duration > 0) {
        const timer = setTimeout(() => {
          opacity.value = withTiming(0, { duration: 150 });
          translateY.value = withTiming(80, { duration: 150 });
          setTimeout(() => onDismiss?.(), 150);
        }, duration);
        return () => clearTimeout(timer);
      }
    } else {
      translateY.value = withTiming(80, { duration: 150 });
      opacity.value = withTiming(0, { duration: 150 });
    }
  }, [duration, onDismiss, opacity, translateY, visible]);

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
      <Text style={styles.message} numberOfLines={2}>{message}</Text>
      {actionLabel != null && actionLabel !== "" && (
        <Pressable onPress={onAction} style={styles.actionButton}>
          <Text style={styles.actionText}>{actionLabel}</Text>
        </Pressable>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 8,
    gap: 12,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  message: {
    flex: 1,
    fontSize: 14,
    color: "#FFFFFF",
    lineHeight: 20,
  },
  actionButton: {
    paddingLeft: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5AC8FA",
  },
});
