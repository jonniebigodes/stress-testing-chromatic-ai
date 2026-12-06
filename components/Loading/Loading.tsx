import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";
import { Skeleton } from "../Skeleton/Skeleton";
import { Spinner } from "../Spinner/Spinner";

export interface LoadingProps {
  /** Variant of loading indicator */
  variant?: "spinner" | "skeleton" | "dots";
  /** Show as fullscreen overlay */
  fullscreen?: boolean;
  /** Show overlay background */
  overlay?: boolean;
  /** Optional loading message */
  message?: string;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Loading state indicator */
export const Loading = ({
  variant = "spinner",
  fullscreen = false,
  overlay = false,
  message,
  style,
}: LoadingProps) => {
  const renderContent = () => {
    switch (variant) {
      case "spinner":
        return <Spinner size="large" color="#007AFF" />;
      case "skeleton":
        return (
          <View style={styles.skeletonContainer}>
            <Skeleton variant="rectangular" width="100%" height={60} />
            <Skeleton variant="rectangular" width="100%" height={60} />
            <Skeleton variant="rectangular" width="100%" height={60} />
          </View>
        );
      case "dots":
        return (
          <View style={styles.dotsContainer}>
            <View style={[styles.dot, styles.dotAnimated]} />
            <View style={[styles.dot, styles.dotAnimated]} />
            <View style={[styles.dot, styles.dotAnimated]} />
          </View>
        );
      default:
        return <Spinner size="large" color="#007AFF" />;
    }
  };

  const containerStyle = fullscreen
    ? styles.fullscreenContainer
    : styles.inlineContainer;

  const overlayStyle = overlay ? styles.overlay : null;

  return (
    <View style={[containerStyle, overlayStyle, style]}>
      <View style={styles.content}>
        {renderContent()}
        {message && <Text style={styles.message}>{message}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  inlineContainer: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  fullscreenContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  message: {
    fontSize: 16,
    color: "#333333",
    marginTop: 12,
  },
  skeletonContainer: {
    width: "100%",
    gap: 12,
  },
  dotsContainer: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#007AFF",
  },
  dotAnimated: {
    opacity: 0.6,
  },
});
