import type { StyleProp, ViewStyle } from "react-native";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export interface SpinnerProps {
  /** Size of the spinner */
  size?: "small" | "large" | number;
  /** Color of the spinner */
  color?: string;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Loading spinner indicator */
export const Spinner = ({
  size = "small",
  color = "#007AFF",
  style,
}: SpinnerProps) => {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});
