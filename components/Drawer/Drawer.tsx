import { useEffect, type ReactNode, type StyleProp, type ViewStyle } from "react";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export interface DrawerProps {
  /** Whether the drawer is visible */
  visible: boolean;
  /** Callback when drawer should close */
  onClose: () => void;
  /** Which edge the drawer slides from */
  position?: "left" | "right" | "top" | "bottom";
  /** Size of the drawer */
  size?: "small" | "medium" | "large" | "full";
  /** Optional title in the drawer header */
  title?: string;
  /** Whether to show a drag handle bar */
  showHandle?: boolean;
  /** Whether to show a semi-transparent backdrop */
  backdrop?: boolean;
  /** Whether tapping the backdrop closes the drawer */
  closeOnBackdrop?: boolean;
  /** Drawer content */
  children: ReactNode;
  /** Custom style for the drawer panel */
  style?: StyleProp<ViewStyle>;
}

function getDrawerDimension(
  position: NonNullable<DrawerProps["position"]>,
  size: NonNullable<DrawerProps["size"]>
): number {
  const isHorizontal = position === "left" || position === "right";

  if (isHorizontal) {
    const map = { small: 240, medium: 320, large: SCREEN_WIDTH * 0.8, full: SCREEN_WIDTH };
    return map[size];
  } else {
    const map = { small: 240, medium: 320, large: SCREEN_HEIGHT * 0.6, full: SCREEN_HEIGHT };
    return map[size];
  }
}

function getOffscreen(position: NonNullable<DrawerProps["position"]>, dim: number) {
  switch (position) {
    case "left": return { x: -dim, y: 0 };
    case "right": return { x: dim, y: 0 };
    case "top": return { x: 0, y: -dim };
    case "bottom": return { x: 0, y: dim };
  }
}

/** Drawer — slide-in panel from any screen edge */
export const Drawer = ({
  visible,
  onClose,
  position = "left",
  size = "medium",
  title,
  showHandle = false,
  backdrop = true,
  closeOnBackdrop = true,
  children,
  style,
}: DrawerProps) => {
  const dim = getDrawerDimension(position, size);
  const offscreen = getOffscreen(position, dim);

  const translateX = useSharedValue(offscreen.x);
  const translateY = useSharedValue(offscreen.y);
  const backdropOpacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateX.value = withTiming(0, { duration: 300 });
      translateY.value = withTiming(0, { duration: 300 });
      backdropOpacity.value = withTiming(1, { duration: 300 });
    } else {
      translateX.value = withTiming(offscreen.x, { duration: 250 });
      translateY.value = withTiming(offscreen.y, { duration: 250 });
      backdropOpacity.value = withTiming(0, { duration: 250 });
    }
  }, [backdropOpacity, offscreen.x, offscreen.y, translateX, translateY, visible]);

  const animatedPanel = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  const animatedBackdrop = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  if (!visible) return null;

  const isHorizontal = position === "left" || position === "right";

  const panelStyle = [
    styles.panel,
    positionStyles[position],
    isHorizontal ? { width: dim } : { height: dim },
  ];

  const handleBar = showHandle ? (
    <View style={[styles.handle, handleStyles[position]]} />
  ) : null;

  return (
    <View style={styles.overlay} pointerEvents="box-none">
      {/* Backdrop */}
      {backdrop && (
        <Animated.View style={[styles.backdrop, animatedBackdrop]}>
          <Pressable
            style={StyleSheet.absoluteFillObject}
            onPress={closeOnBackdrop ? onClose : undefined}
          />
        </Animated.View>
      )}

      {/* Panel */}
      <Animated.View style={[panelStyle, animatedPanel, style]}>
        {/* Handle */}
        {handleBar}

        {/* Header */}
        {title != null && (
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <Pressable onPress={onClose} hitSlop={8} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </View>
        )}

        {/* Content */}
        <View style={styles.content}>{children}</View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  panel: {
    position: "absolute",
    backgroundColor: "#FFFFFF",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 10,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E5E5EA",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: "600",
    color: "#000000",
  },
  closeButton: {
    padding: 4,
  },
  closeText: {
    fontSize: 16,
    color: "#8E8E93",
    fontWeight: "600",
  },
  content: {
    flex: 1,
    padding: 20,
  },
});

const positionStyles = StyleSheet.create({
  left: {
    top: 0,
    bottom: 0,
    left: 0,
  },
  right: {
    top: 0,
    bottom: 0,
    right: 0,
  },
  top: {
    top: 0,
    left: 0,
    right: 0,
  },
  bottom: {
    bottom: 0,
    left: 0,
    right: 0,
  },
});

const handleStyles = StyleSheet.create({
  left: {
    alignSelf: "flex-end",
    marginVertical: 12,
    marginRight: 8,
  },
  right: {
    alignSelf: "flex-start",
    marginVertical: 12,
    marginLeft: 8,
  },
  top: {
    alignSelf: "center",
    marginVertical: 8,
  },
  bottom: {
    alignSelf: "center",
    marginTop: 8,
    marginBottom: 4,
  },
});
