import { Image as ExpoImage } from "expo-image";
import { useState, type ReactNode } from "react";
import type { ImageSourcePropType, StyleProp, ViewStyle } from "react-native";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export interface ImageProps {
  /** Image source - can be remote URL or local require */
  source: ImageSourcePropType | { uri: string };
  /** Width of the image */
  width?: number | string;
  /** Height of the image */
  height?: number | string;
  /** Resize mode */
  resizeMode?: "cover" | "contain" | "stretch" | "center";
  /** Fallback content when image fails to load */
  fallback?: ReactNode;
  /** Loading behavior */
  loading?: "lazy" | "eager";
  /** Callback when image loads successfully */
  onLoad?: () => void;
  /** Callback when image fails to load */
  onError?: () => void;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Optimized image component with loading and error states */
export const Image = ({
  source,
  width = "100%",
  height = 200,
  resizeMode = "cover",
  fallback,
  loading = "eager",
  onLoad,
  onError,
  style,
}: ImageProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoading(false);
    onLoad?.();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    onError?.();
  };

  if (hasError && fallback) {
    return (
      <View style={[styles.container, { width, height }, style]}>
        {fallback}
      </View>
    );
  }

  if (hasError) {
    return (
      <View
        style={[
          styles.container,
          styles.errorContainer,
          { width, height },
          style,
        ]}
      >
        <Text style={styles.errorText}>Failed to load image</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { width, height }, style]}>
      <ExpoImage
        source={source}
        style={{ width: "100%", height: "100%" }}
        contentFit={resizeMode}
        transition={200}
        onLoad={handleLoad}
        onError={handleError}
        priority={loading === "eager" ? "high" : "normal"}
      />
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="#007AFF" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    backgroundColor: "#F5F5F5",
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F5F5",
  },
  errorContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF5F5",
  },
  errorText: {
    fontSize: 14,
    color: "#FF3B30",
  },
});
