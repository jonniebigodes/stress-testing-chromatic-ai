import { useState } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export interface TreeNode {
  /** Unique identifier */
  key: string;
  /** Display label */
  label: string;
  /** Child nodes */
  children?: TreeNode[];
  /** Optional icon override */
  icon?: string;
  /** Whether this node is disabled */
  disabled?: boolean;
}

export interface TreeViewProps {
  /** Tree data */
  nodes: TreeNode[];
  /** Controlled set of expanded node keys */
  expandedKeys?: Set<string>;
  /** Callback when a node is toggled */
  onToggle?: (key: string) => void;
  /** Visual variant */
  variant?: "default" | "bordered" | "lined";
  /** Size */
  size?: "small" | "medium" | "large";
  /** Whether to show icons */
  showIcons?: boolean;
  /** Indentation per level in pixels */
  indent?: number;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

const FONT_SIZES: Record<NonNullable<TreeViewProps["size"]>, number> = {
  small: 13,
  medium: 15,
  large: 17,
};

const ROW_HEIGHTS: Record<NonNullable<TreeViewProps["size"]>, number> = {
  small: 36,
  medium: 44,
  large: 52,
};

interface TreeNodeItemProps {
  node: TreeNode;
  level: number;
  expandedKeys: Set<string>;
  onToggle?: (key: string) => void;
  variant: NonNullable<TreeViewProps["variant"]>;
  size: NonNullable<TreeViewProps["size"]>;
  showIcons: boolean;
  indent: number;
}

const TreeNodeItem = ({
  node,
  level,
  expandedKeys,
  onToggle,
  variant,
  size,
  showIcons,
  indent,
}: TreeNodeItemProps) => {
  const isParent = node.children != null && node.children.length > 0;
  const isExpanded = expandedKeys.has(node.key);

  const contentHeight = useSharedValue(0);
  const rotation = useSharedValue(isExpanded ? 90 : 0);

  const animatedContent = useAnimatedStyle(() => ({
    height: isExpanded
      ? withTiming(contentHeight.value, { duration: 300 })
      : withTiming(0, { duration: 300 }),
    opacity: isExpanded
      ? withTiming(1, { duration: 300 })
      : withTiming(0, { duration: 150 }),
  }));

  const animatedArrow = useAnimatedStyle(() => {
    rotation.value = isExpanded
      ? withTiming(90, { duration: 300 })
      : withTiming(0, { duration: 300 });
    return { transform: [{ rotate: `${rotation.value}deg` }] };
  });

  const fontSize = FONT_SIZES[size];
  const rowHeight = ROW_HEIGHTS[size];

  const icon = node.icon
    ? node.icon
    : showIcons
    ? isParent
      ? "📁"
      : "📄"
    : null;

  const handlePress = () => {
    if (!node.disabled && isParent) {
      onToggle?.(node.key);
    }
  };

  return (
    <View>
      <Pressable
        onPress={handlePress}
        disabled={node.disabled || !isParent}
        style={[
          styles.row,
          { paddingLeft: 16 + indent * level, minHeight: rowHeight },
          variant === "bordered" && styles.rowBordered,
          variant === "lined" && styles.rowLined,
          node.disabled && styles.rowDisabled,
        ]}
      >
        {/* Arrow for parent nodes */}
        {isParent ? (
          <Animated.Text style={[styles.arrow, { fontSize: fontSize - 2 }, animatedArrow]}>
            ▶
          </Animated.Text>
        ) : (
          <View style={styles.arrowPlaceholder} />
        )}

        {/* Icon */}
        {icon != null && (
          <Text style={[styles.icon, { fontSize }]}>{icon}</Text>
        )}

        {/* Label */}
        <Text
          style={[
            styles.label,
            { fontSize },
            isParent && styles.labelParent,
            node.disabled && styles.labelDisabled,
          ]}
        >
          {node.label}
        </Text>
      </Pressable>

      {/* Children container (animated) */}
      {isParent && (
        <Animated.View
          style={[styles.childrenContainer, animatedContent]}
          onLayout={(e) => {
            if (isExpanded) {
              contentHeight.value = e.nativeEvent.layout.height;
            }
          }}
        >
          <View>
            {node.children!.map((child) => (
              <TreeNodeItem
                key={child.key}
                node={child}
                level={level + 1}
                expandedKeys={expandedKeys}
                onToggle={onToggle}
                variant={variant}
                size={size}
                showIcons={showIcons}
                indent={indent}
              />
            ))}
          </View>
        </Animated.View>
      )}
    </View>
  );
};

/** TreeView — hierarchical list with expand/collapse animation */
export const TreeView = ({
  nodes,
  expandedKeys: controlledExpandedKeys,
  onToggle,
  variant = "default",
  size = "medium",
  showIcons = true,
  indent = 20,
  style,
}: TreeViewProps) => {
  const [internalExpandedKeys, setInternalExpandedKeys] = useState<Set<string>>(
    new Set()
  );

  const expandedKeys =
    controlledExpandedKeys !== undefined
      ? controlledExpandedKeys
      : internalExpandedKeys;

  const handleToggle = (key: string) => {
    if (controlledExpandedKeys === undefined) {
      setInternalExpandedKeys((prev) => {
        const next = new Set(prev);
        if (next.has(key)) next.delete(key);
        else next.add(key);
        return next;
      });
    }
    onToggle?.(key);
  };

  return (
    <View style={[styles.container, variantContainerStyles[variant], style]}>
      {nodes.map((node) => (
        <TreeNodeItem
          key={node.key}
          node={node}
          level={0}
          expandedKeys={expandedKeys}
          onToggle={handleToggle}
          variant={variant}
          size={size}
          showIcons={showIcons}
          indent={indent}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingRight: 16,
    paddingVertical: 4,
  },
  rowBordered: {
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  rowLined: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E5EA",
  },
  rowDisabled: {
    opacity: 0.4,
  },
  arrow: {
    color: "#007AFF",
    width: 16,
    textAlign: "center",
  },
  arrowPlaceholder: {
    width: 16,
  },
  icon: {
    lineHeight: 22,
  },
  label: {
    flex: 1,
    color: "#000000",
  },
  labelParent: {
    fontWeight: "600",
  },
  labelDisabled: {
    color: "#C7C7CC",
  },
  childrenContainer: {
    overflow: "hidden",
  },
});

const variantContainerStyles = StyleSheet.create({
  default: {},
  bordered: {
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderRadius: 8,
  },
  lined: {
    borderTopWidth: 1,
    borderTopColor: "#E5E5EA",
  },
});
