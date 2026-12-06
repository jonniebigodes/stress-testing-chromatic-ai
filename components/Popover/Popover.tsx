import type { ReactNode, StyleProp, ViewStyle } from "react-native";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export interface PopoverProps {
  /** Whether the popover is visible */
  visible: boolean;
  /** Callback when the popover should close */
  onClose: () => void;
  /** Trigger element (for display only — not truly anchored) */
  trigger?: ReactNode;
  /** Optional title */
  title?: string;
  /** Popover body content */
  children: ReactNode;
  /** Preferred arrow direction (visual hint only — panel is screen-centered) */
  position?: "top" | "bottom" | "left" | "right";
  /** Visual variant */
  variant?: "default" | "dark" | "light";
  /** Maximum width of the popover panel */
  maxWidth?: number;
  /** Custom style for the panel */
  style?: StyleProp<ViewStyle>;
}

const VARIANT_BG: Record<NonNullable<PopoverProps["variant"]>, string> = {
  default: "#FFFFFF",
  dark: "#1C1C1E",
  light: "#F5F5F5",
};

const VARIANT_BORDER: Record<NonNullable<PopoverProps["variant"]>, string> = {
  default: "#E5E5EA",
  dark: "#3A3A3C",
  light: "#E5E5EA",
};

const VARIANT_TITLE_COLOR: Record<NonNullable<PopoverProps["variant"]>, string> = {
  default: "#000000",
  dark: "#FFFFFF",
  light: "#000000",
};

const VARIANT_TEXT_COLOR: Record<NonNullable<PopoverProps["variant"]>, string> = {
  default: "#000000",
  dark: "#EBEBF5",
  light: "#3C3C43",
};

/** Popover — floating panel with an arrow indicator, centered on screen.
 * TODO: true anchor via ref.measure() for per-trigger positioning. */
export const Popover = ({
  visible,
  onClose,
  trigger,
  title,
  children,
  position = "bottom",
  variant = "default",
  maxWidth = 280,
  style,
}: PopoverProps) => {
  const bg = VARIANT_BG[variant];
  const borderColor = VARIANT_BORDER[variant];
  const titleColor = VARIANT_TITLE_COLOR[variant];
  const textColor = VARIANT_TEXT_COLOR[variant];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {/* Backdrop */}
      <Pressable style={styles.backdrop} onPress={onClose} />

      {/* Centered panel */}
      <View style={styles.overlay} pointerEvents="box-none">
        <View
          style={[
            styles.panel,
            { backgroundColor: bg, borderColor, maxWidth },
            style,
          ]}
        >
          {/* Arrow indicator */}
          <View
            style={[
              styles.arrow,
              arrowPositionStyles[position],
              { backgroundColor: bg, borderColor },
            ]}
          />

          {/* Header */}
          {title != null && (
            <View style={styles.header}>
              <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
              <Pressable onPress={onClose} hitSlop={8} style={styles.closeButton}>
                <Text style={[styles.closeText, { color: textColor }]}>✕</Text>
              </Pressable>
            </View>
          )}

          {/* Body */}
          <View style={styles.body}>{children}</View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  panel: {
    borderWidth: 1,
    borderRadius: 12,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    overflow: "visible",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
  },
  closeButton: {
    padding: 2,
  },
  closeText: {
    fontSize: 14,
    color: "#8E8E93",
  },
  body: {
    padding: 16,
    paddingTop: 8,
  },
  arrow: {
    position: "absolute",
    width: 12,
    height: 12,
    borderWidth: 1,
    transform: [{ rotate: "45deg" }],
  },
});

const arrowPositionStyles = StyleSheet.create({
  bottom: {
    top: -7,
    alignSelf: "center",
    left: "50%",
    marginLeft: -6,
  },
  top: {
    bottom: -7,
    alignSelf: "center",
    left: "50%",
    marginLeft: -6,
  },
  left: {
    right: -7,
    top: "50%",
    marginTop: -6,
  },
  right: {
    left: -7,
    top: "50%",
    marginTop: -6,
  },
});
