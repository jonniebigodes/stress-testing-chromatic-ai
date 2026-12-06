import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

export interface CardProps {
  /** Card title */
  title?: string;
  /** Card content */
  content?: string;
  /** Orientation of the card */
  orientation?: "vertical" | "horizontal";
  /** Card variant */
  variant?: "default" | "elevated" | "outlined";
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Card component for displaying content */
export const Card = ({
  title,
  content,
  orientation = "vertical",
  variant = "default",
  style,
}: CardProps) => {
  const variantStyle = styles[variant];
  const orientationStyle =
    orientation === "horizontal" ? styles.horizontal : styles.vertical;

  return (
    <View style={[styles.card, variantStyle, orientationStyle, style]}>
      {title && (
        <Text
          style={[
            styles.title,
            orientation === "horizontal" && styles.titleHorizontal,
          ]}
        >
          {title}
        </Text>
      )}
      {content && <Text style={styles.content}>{content}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    alignSelf: "stretch",
  },
  vertical: {
    flexDirection: "column",
  },
  horizontal: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    flexWrap: "wrap",
  },
  default: {
    backgroundColor: "#F5F5F5",
  },
  elevated: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  outlined: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#D1D1D6",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 8,
    flexShrink: 1,
  },
  titleHorizontal: {
    marginBottom: 0,
    flex: 1,
  },
  content: {
    fontSize: 14,
    color: "#666666",
    flexShrink: 1,
    flex: 1,
  },
});
