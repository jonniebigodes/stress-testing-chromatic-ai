import type { ReactNode, StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface ModalProps {
  /** Whether the modal is visible */
  visible: boolean;
  /** Callback when modal should close */
  onClose: () => void;
  /** Size of the modal */
  size?: "small" | "medium" | "large" | "fullscreen";
  /** Position of the modal */
  position?: "center" | "bottom" | "top";
  /** Visual variant */
  variant?: "default" | "drawer" | "popup";
  /** Show backdrop behind modal */
  backdrop?: boolean;
  /** Close modal when backdrop is pressed */
  closeOnBackdrop?: boolean;
  /** Show a ✕ button in the top-right corner of the modal */
  showCloseButton?: boolean;
  /** Modal content */
  children: ReactNode;
  /** Custom style for modal content */
  style?: StyleProp<ViewStyle>;
}

/** Modal overlay component */
export const Modal = ({
  visible,
  onClose,
  size = "medium",
  position = "center",
  variant = "default",
  backdrop = true,
  closeOnBackdrop = true,
  showCloseButton = true,
  children,
  style,
}: ModalProps) => {
  if (!visible) return null;

  const handleBackdropPress = () => {
    if (closeOnBackdrop) {
      onClose();
    }
  };

  const sizeStyle = sizeStyles[size];
  const positionStyle = positionStyles[position];
  const variantStyle = variantStyles[variant];

  return (
    <View style={styles.overlay}>
      {backdrop && (
        <Pressable style={styles.backdrop} onPress={handleBackdropPress} />
      )}
      <View style={[styles.modalContainer, positionStyle]}>
        <View style={[styles.modalContent, sizeStyle, variantStyle, style]}>
          {showCloseButton && (
            <Pressable
              style={styles.closeButton}
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Close modal"
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </Pressable>
          )}
          {children}
        </View>
      </View>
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
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 12,
    padding: 4,
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 16,
    color: "#8E8E93",
    fontWeight: "600",
  },
});

const sizeStyles = StyleSheet.create({
  small: {
    width: "70%",
    maxWidth: 300,
  },
  medium: {
    width: "85%",
    maxWidth: 500,
  },
  large: {
    width: "95%",
    maxWidth: 700,
  },
  fullscreen: {
    width: "100%",
    height: "100%",
    borderRadius: 0,
    maxWidth: undefined,
  },
});

const positionStyles = StyleSheet.create({
  center: {
    justifyContent: "center",
  },
  bottom: {
    justifyContent: "flex-end",
  },
  top: {
    justifyContent: "flex-start",
    paddingTop: 60,
  },
});

const variantStyles = StyleSheet.create({
  default: {
    borderRadius: 12,
  },
  drawer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  popup: {
    borderRadius: 8,
  },
});
