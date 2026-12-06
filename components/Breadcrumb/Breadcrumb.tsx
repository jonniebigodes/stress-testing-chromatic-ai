import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export interface BreadcrumbItem {
  /** Unique key for the item */
  key: string;
  /** Display label */
  label: string;
  /** Whether this item is non-interactive */
  disabled?: boolean;
}

export interface BreadcrumbProps {
  /** Ordered list of breadcrumb items */
  items: BreadcrumbItem[];
  /** Separator character between items */
  separator?: string;
  /** Visual variant */
  variant?: "default" | "outlined" | "filled";
  /** Size */
  size?: "small" | "medium" | "large";
  /** Maximum number of items to show — middle items are replaced with … */
  maxItems?: number;
  /** Callback when a non-current item is pressed */
  onPress?: (item: BreadcrumbItem, index: number) => void;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

function truncateItems(items: BreadcrumbItem[], maxItems: number): (BreadcrumbItem | "ellipsis")[] {
  if (items.length <= maxItems) return items;
  const firstItem = items[0];
  const lastItems = items.slice(-(maxItems - 2));
  return [firstItem, "ellipsis", ...lastItems];
}

/** Breadcrumb navigation component */
export const Breadcrumb = ({
  items,
  separator = "›",
  variant = "default",
  size = "medium",
  maxItems,
  onPress,
  style,
}: BreadcrumbProps) => {
  const displayItems = maxItems != null && maxItems > 1 ? truncateItems(items, maxItems) : items;
  const sizeStyle = sizeStyles[size];
  const variantStyle = variantStyles[variant];
  const fontSize = FONT_SIZES[size];
  const lastRealIndex = items.length - 1;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[variantStyle, style]}
      contentContainerStyle={[styles.container, sizeStyle]}
    >
      {displayItems.map((item, idx) => {
        const isLast = idx === displayItems.length - 1;

        if (item === "ellipsis") {
          return (
            <View key="ellipsis" style={styles.itemRow}>
              <Text style={[styles.ellipsis, { fontSize }]}>…</Text>
              {!isLast && (
                <Text style={[styles.separator, { fontSize }]}>{separator}</Text>
              )}
            </View>
          );
        }

        // Original index in the source items array
        const originalIndex = items.findIndex((i) => i.key === item.key);
        const isCurrent = originalIndex === lastRealIndex;
        const isDisabled = item.disabled ?? false;
        const canPress = onPress != null && !isCurrent && !isDisabled;

        return (
          <View key={item.key} style={styles.itemRow}>
            {canPress ? (
              <Pressable onPress={() => onPress(item, originalIndex)}>
                <Text style={[styles.itemText, { fontSize }, styles.linkText]}>
                  {item.label}
                </Text>
              </Pressable>
            ) : (
              <Text
                style={[
                  styles.itemText,
                  { fontSize },
                  isCurrent && styles.currentText,
                  isDisabled && styles.disabledText,
                ]}
              >
                {item.label}
              </Text>
            )}
            {!isLast && (
              <Text style={[styles.separator, { fontSize }]}>{separator}</Text>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
};

const FONT_SIZES: Record<NonNullable<BreadcrumbProps["size"]>, number> = {
  small: 11,
  medium: 13,
  large: 15,
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "nowrap",
    gap: 4,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  itemText: {
    color: "#8E8E93",
    fontWeight: "400",
  },
  linkText: {
    color: "#007AFF",
  },
  currentText: {
    color: "#000000",
    fontWeight: "600",
  },
  disabledText: {
    color: "#C7C7CC",
  },
  ellipsis: {
    color: "#8E8E93",
  },
  separator: {
    color: "#C7C7CC",
    fontWeight: "300",
  },
});

const sizeStyles = StyleSheet.create({
  small: { paddingVertical: 4, paddingHorizontal: 8 },
  medium: { paddingVertical: 6, paddingHorizontal: 12 },
  large: { paddingVertical: 8, paddingHorizontal: 16 },
});

const variantStyles = StyleSheet.create({
  default: {},
  outlined: {
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderRadius: 8,
  },
  filled: {
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
  },
});
