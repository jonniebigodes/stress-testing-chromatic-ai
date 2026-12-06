import { useState, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export interface AccordionItemType {
  /** Title of the accordion item */
  title: string;
  /** Content to display when expanded */
  content: ReactNode;
  /** Whether this item is disabled */
  disabled?: boolean;
}

export interface AccordionProps {
  /** Array of accordion items */
  items: AccordionItemType[];
  /** Allow multiple items to be open at once */
  allowMultiple?: boolean;
  /** Indexes of items that should be open by default */
  defaultOpenIndexes?: number[];
  /** Visual variant */
  variant?: "bordered" | "filled" | "simple";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Expandable accordion component */
export const Accordion = ({
  items,
  allowMultiple = false,
  defaultOpenIndexes = [],
  variant = "simple",
  style,
}: AccordionProps) => {
  const [openIndexes, setOpenIndexes] = useState<number[]>(defaultOpenIndexes);

  const toggleItem = (index: number) => {
    if (items[index].disabled) return;

    if (allowMultiple) {
      setOpenIndexes((prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index)
          : [...prev, index],
      );
    } else {
      setOpenIndexes((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  const variantStyle = variantStyles[variant];

  return (
    <View style={[styles.container, style]}>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          isOpen={openIndexes.includes(index)}
          onToggle={() => toggleItem(index)}
          disabled={item.disabled}
          variant={variant}
          variantStyle={variantStyle}
        />
      ))}
    </View>
  );
};

interface AccordionItemProps {
  title: string;
  content: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  disabled?: boolean;
  variant: "bordered" | "filled" | "simple";
  variantStyle: any;
}

const AccordionItem = ({
  title,
  content,
  isOpen,
  onToggle,
  disabled,
  variant,
  variantStyle,
}: AccordionItemProps) => {
  const height = useSharedValue(0);
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: isOpen
        ? withTiming(height.value, { duration: 300 })
        : withTiming(0, { duration: 300 }),
      opacity: isOpen
        ? withTiming(1, { duration: 300 })
        : withTiming(0, { duration: 150 }),
    };
  });

  const iconStyle = useAnimatedStyle(() => {
    rotation.value = isOpen
      ? withTiming(90, { duration: 300 })
      : withTiming(0, { duration: 300 });
    return {
      transform: [{ rotate: `${rotation.value}deg` }],
    };
  });

  return (
    <View style={[styles.item, variantStyle, disabled && styles.disabled]}>
      <Pressable style={styles.header} onPress={onToggle} disabled={disabled}>
        <Animated.Text style={[styles.icon, iconStyle]}>▶</Animated.Text>
        <Text style={[styles.title, disabled && styles.disabledText]}>
          {title}
        </Text>
      </Pressable>
      <Animated.View
        style={[styles.contentContainer, animatedStyle]}
        onLayout={(e) => {
          if (isOpen) {
            height.value = e.nativeEvent.layout.height;
          }
        }}
      >
        <View style={styles.content}>{content}</View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  item: {
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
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
    paddingTop: 0,
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    color: "#8E8E93",
  },
});

const variantStyles = StyleSheet.create({
  simple: {
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  bordered: {
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderRadius: 8,
  },
  filled: {
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
  },
});
