import { type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export interface TabItem {
  /** Unique identifier for the tab */
  value: string;
  /** Label to display */
  label: string;
  /** Optional icon */
  icon?: ReactNode;
  /** Whether this tab is disabled */
  disabled?: boolean;
}

export interface TabsProps {
  /** Array of tabs */
  tabs: TabItem[];
  /** Currently active tab value */
  activeTab: string;
  /** Callback when tab changes */
  onChange: (value: string) => void;
  /** Visual variant */
  variant?: "default" | "pills" | "underline";
  /** Orientation of tabs */
  orientation?: "horizontal" | "vertical";
  /** Enable scrolling for many tabs */
  scrollable?: boolean;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Tab navigation component */
export const Tabs = ({
  tabs,
  activeTab,
  onChange,
  variant = "default",
  orientation = "horizontal",
  scrollable = false,
  style,
}: TabsProps) => {
  const variantStyle = variantStyles[variant];
  const isHorizontal = orientation === "horizontal";

  const renderTab = ({ item }: { item: TabItem }) => {
    const isActive = activeTab === item.value;
    const activeStyle = isActive ? variantActiveStyles[variant] : null;
    const activeLabelStyle = isActive ? variantActiveLabelStyles[variant] : null;

    return (
      <Pressable
        onPress={() => !item.disabled && onChange(item.value)}
        disabled={item.disabled}
        style={({ pressed }) => [
          styles.tab,
          variantStyle,
          activeStyle,
          item.disabled && styles.disabledTab,
          pressed && !item.disabled && styles.pressedTab,
          !isHorizontal && styles.verticalTab,
        ]}
      >
        {item.icon && <View style={styles.icon}>{item.icon}</View>}
        <Text
          style={[
            styles.label,
            activeLabelStyle,
            item.disabled && styles.disabledLabel,
          ]}
        >
          {item.label}
        </Text>
      </Pressable>
    );
  };

  if (scrollable && isHorizontal) {
    return (
      <FlatList
        data={tabs}
        renderItem={renderTab}
        keyExtractor={(item) => item.value}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.container, style]}
        contentContainerStyle={styles.contentContainer}
      />
    );
  }

  if (scrollable && !isHorizontal) {
    return (
      <ScrollView
        style={[styles.container, styles.verticalContainer, style]}
        showsVerticalScrollIndicator={false}
      >
        {tabs.map((item) => (
          <View key={item.value}>{renderTab({ item })}</View>
        ))}
      </ScrollView>
    );
  }

  return (
    <View
      style={[
        styles.container,
        isHorizontal ? styles.horizontalContainer : styles.verticalContainer,
        style,
      ]}
    >
      {tabs.map((item) => (
        <View key={item.value}>{renderTab({ item })}</View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "transparent",
  },
  horizontalContainer: {
    flexDirection: "row",
  },
  verticalContainer: {
    flexDirection: "column",
  },
  contentContainer: {
    gap: 8,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 8,
  },
  verticalTab: {
    marginBottom: 4,
  },
  icon: {
    width: 20,
    height: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#8E8E93",
  },
  disabledTab: {
    opacity: 0.5,
  },
  disabledLabel: {
    color: "#C7C7CC",
  },
  pressedTab: {
    opacity: 0.7,
  },
});

const variantStyles = StyleSheet.create({
  default: {
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  pills: {
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
  },
  underline: {
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
});

const variantActiveStyles = StyleSheet.create({
  default: {
    borderBottomColor: "#007AFF",
  },
  pills: {
    backgroundColor: "#007AFF",
  },
  underline: {
    borderBottomColor: "#007AFF",
  },
});

const variantActiveLabelStyles = StyleSheet.create({
  default: {
    color: "#007AFF",
    fontWeight: "600",
  },
  pills: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  underline: {
    color: "#007AFF",
    fontWeight: "600",
  },
});
