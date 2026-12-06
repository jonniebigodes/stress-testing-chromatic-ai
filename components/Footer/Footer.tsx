import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

export interface FooterProps {
  /** Main text content */
  text?: string;
  /** Optional secondary text */
  subtext?: string;
  /** Alignment of text */
  align?: "left" | "center" | "right";
  /** Variant style */
  variant?: "default" | "minimal" | "bordered";
  /** Custom left content */
  left?: ReactNode;
  /** Custom center content */
  center?: ReactNode;
  /** Custom right content */
  right?: ReactNode;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Footer component for page/section footers */
export const Footer = ({
  text,
  subtext,
  align = "center",
  variant = "default",
  left,
  center,
  right,
  style,
}: FooterProps) => {
  const alignmentStyles = {
    left: styles.alignLeft,
    center: styles.alignCenter,
    right: styles.alignRight,
  };

  const variantStyles = {
    default: styles.defaultVariant,
    minimal: styles.minimalVariant,
    bordered: styles.borderedVariant,
  };

  const hasCustomContent = left || center || right;

  return (
    <View style={[styles.container, variantStyles[variant], style]}>
      {hasCustomContent ? (
        <View style={styles.customLayout}>
          {left && <View style={styles.leftSection}>{left}</View>}
          {center && <View style={styles.centerSection}>{center}</View>}
          {right && <View style={styles.rightSection}>{right}</View>}
        </View>
      ) : (
        <View style={[styles.textContainer, alignmentStyles[align]]}>
          {text && <Text style={styles.text}>{text}</Text>}
          {subtext && <Text style={styles.subtext}>{subtext}</Text>}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  defaultVariant: {
    backgroundColor: "#F5F5F5",
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  minimalVariant: {
    backgroundColor: "transparent",
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  borderedVariant: {
    backgroundColor: "white",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: "#E5E5EA",
  },
  textContainer: {
    gap: 4,
  },
  alignLeft: {
    alignItems: "flex-start",
  },
  alignCenter: {
    alignItems: "center",
  },
  alignRight: {
    alignItems: "flex-end",
  },
  text: {
    fontSize: 12,
    color: "#8E8E93",
  },
  subtext: {
    fontSize: 10,
    color: "#C7C7CC",
  },
  customLayout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftSection: {
    flex: 1,
    alignItems: "flex-start",
  },
  centerSection: {
    flex: 1,
    alignItems: "center",
  },
  rightSection: {
    flex: 1,
    alignItems: "flex-end",
  },
});
