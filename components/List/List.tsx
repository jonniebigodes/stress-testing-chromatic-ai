import type { ReactNode } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
  type StyleProp,
  type ViewStyle,
} from "react-native";

export interface ListItem {
  /** Unique identifier */
  id: string;
  /** Content to display */
  content: ReactNode;
}

export interface ListProps<T = ListItem> {
  /** Array of items to display */
  items: T[];
  /** Render function for each item */
  renderItem: ListRenderItem<T>;
  /** Optional header component */
  header?: ReactNode;
  /** Optional footer component */
  footer?: ReactNode;
  /** Enable dividers between items */
  dividers?: boolean;
  /** Variant style */
  variant?: "default" | "bordered" | "filled";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
  /** Message to show when list is empty */
  emptyMessage?: string;
  /** Custom empty state component */
  emptyComponent?: ReactNode;
  /** Enable horizontal scrolling */
  horizontal?: boolean;
}

/** List component for displaying collections of items */
export const List = <T extends { id: string }>({
  items,
  renderItem,
  header,
  footer,
  dividers = false,
  variant = "default",
  style,
  emptyMessage = "No items to display",
  emptyComponent,
  horizontal = false,
}: ListProps<T>) => {
  const variantStyles = {
    default: styles.defaultVariant,
    bordered: styles.borderedVariant,
    filled: styles.filledVariant,
  };

  const ItemSeparator = dividers
    ? () => <View style={styles.separator} />
    : undefined;

  const EmptyComponent = () => {
    if (emptyComponent) {
      return <>{emptyComponent}</>;
    }
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{emptyMessage}</Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, variantStyles[variant], style]}>
      {header && <View style={styles.header}>{header}</View>}
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={EmptyComponent}
        horizontal={horizontal}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      />
      {footer && <View style={styles.footer}>{footer}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  defaultVariant: {
    backgroundColor: "transparent",
  },
  borderedVariant: {
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderRadius: 8,
  },
  filledVariant: {
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
    padding: 8,
  },
  header: {
    marginBottom: 8,
  },
  footer: {
    marginTop: 8,
  },
  separator: {
    height: 1,
    backgroundColor: "#E5E5EA",
  },
  emptyContainer: {
    paddingVertical: 32,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#8E8E93",
  },
});
