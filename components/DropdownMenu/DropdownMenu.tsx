import { useState, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export interface DropdownMenuItem {
  /** Label to display */
  label: string;
  /** Unique value */
  value: string;
  /** Optional icon */
  icon?: ReactNode;
  /** Callback when item is pressed */
  onPress?: () => void;
  /** Whether this item is disabled */
  disabled?: boolean;
}

export interface DropdownMenuProps {
  /** Trigger element to open menu */
  trigger: ReactNode;
  /** Array of menu items */
  items: DropdownMenuItem[];
  /** Position of dropdown relative to trigger */
  position?: "bottom-left" | "bottom-right" | "top-left" | "top-right";
  /** Visual variant */
  variant?: "default" | "menu" | "context";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Dropdown menu component */
export const DropdownMenu = ({
  trigger,
  items,
  position = "bottom-left",
  variant = "default",
  style,
}: DropdownMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleItemPress = (item: DropdownMenuItem) => {
    if (!item.disabled) {
      item.onPress?.();
      setIsOpen(false);
    }
  };

  const variantStyle = variantStyles[variant];

  return (
    <View style={[styles.container, style]}>
      <Pressable onPress={() => setIsOpen(true)}>{trigger}</Pressable>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)}>
          <View style={[styles.dropdown, variantStyle]}>
            <ScrollView style={styles.scrollView}>
              {items.map((item, index) => (
                <View key={item.value}>
                  <Pressable
                    style={({ pressed }) => [
                      styles.item,
                      item.disabled && styles.disabledItem,
                      pressed && !item.disabled && styles.pressedItem,
                    ]}
                    onPress={() => handleItemPress(item)}
                    disabled={item.disabled}
                  >
                    {item.icon && <View style={styles.icon}>{item.icon}</View>}
                    <Text
                      style={[
                        styles.label,
                        item.disabled && styles.disabledLabel,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                  {index < items.length - 1 && <View style={styles.divider} />}
                </View>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  dropdown: {
    backgroundColor: "white",
    borderRadius: 8,
    minWidth: 200,
    maxHeight: 400,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  scrollView: {
    maxHeight: 400,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  icon: {
    width: 20,
    height: 20,
  },
  label: {
    fontSize: 14,
    color: "#000000",
  },
  disabledItem: {
    opacity: 0.5,
  },
  disabledLabel: {
    color: "#8E8E93",
  },
  pressedItem: {
    backgroundColor: "#F5F5F5",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E5EA",
    marginHorizontal: 8,
  },
});

const variantStyles = StyleSheet.create({
  default: {
    borderRadius: 8,
  },
  menu: {
    borderRadius: 12,
    paddingVertical: 8,
  },
  context: {
    borderRadius: 6,
  },
});
