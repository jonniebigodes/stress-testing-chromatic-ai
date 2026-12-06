import { useEffect, useState, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export interface CollapsibleProps {
  /** Whether the collapsible is open (controlled mode) */
  isOpen?: boolean;
  /** Callback when toggle state changes */
  onToggle?: (isOpen: boolean) => void;
  /** Title text to display in header */
  title?: string;
  /** Custom header render function */
  renderHeader?: () => ReactNode;
  /** Content to display when expanded */
  children: ReactNode;
  /** Animation duration in milliseconds */
  animationDuration?: number;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Collapsible panel with smooth animations */
export const Collapsible = ({
  isOpen: controlledIsOpen,
  onToggle,
  title,
  renderHeader,
  children,
  animationDuration = 300,
  style,
}: CollapsibleProps) => {
  const isControlled = controlledIsOpen !== undefined;
  const [uncontrolledIsOpen, setUncontrolledIsOpen] = useState(false);

  const isOpen = isControlled ? controlledIsOpen : uncontrolledIsOpen;

  const height = useSharedValue(0);
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = isOpen
      ? withTiming(90, { duration: animationDuration })
      : withTiming(0, { duration: animationDuration });
  }, [isOpen, animationDuration, rotation]);

  const handleToggle = () => {
    if (isControlled) {
      onToggle?.(!isOpen);
    } else {
      setUncontrolledIsOpen(!isOpen);
      onToggle?.(!isOpen);
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: isOpen
        ? withTiming(height.value, { duration: animationDuration })
        : withTiming(0, { duration: animationDuration }),
      opacity: isOpen
        ? withTiming(1, { duration: animationDuration })
        : withTiming(0, { duration: animationDuration / 2 }),
    };
  });

  const iconStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }],
    };
  });

  return (
    <View style={[styles.container, style]}>
      <Pressable style={styles.header} onPress={handleToggle}>
        {renderHeader ? (
          renderHeader()
        ) : (
          <>
            <Animated.Text style={[styles.icon, iconStyle]}>▶</Animated.Text>
            <Text style={styles.title}>{title || "Toggle"}</Text>
          </>
        )}
      </Pressable>
      <Animated.View
        style={[styles.contentContainer, animatedStyle]}
        onLayout={(e) => {
          if (isOpen) {
            height.value = e.nativeEvent.layout.height;
          }
        }}
      >
        <View style={styles.content}>{children}</View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
    backgroundColor: "#F5F5F5",
  },
  icon: {
    fontSize: 12,
    color: "#007AFF",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
    flex: 1,
  },
  contentContainer: {
    overflow: "hidden",
  },
  content: {
    padding: 16,
  },
});
