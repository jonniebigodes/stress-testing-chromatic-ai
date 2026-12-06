import { useVideoPlayer, VideoView } from "expo-video";
import { useEffect, useState } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export type VideoSource = string | number | { uri: string };

type ContentFit = "cover" | "contain" | "fill";

const resizeModeMap: Record<NonNullable<VideoProps["resizeMode"]>, ContentFit> =
  {
    cover: "cover",
    contain: "contain",
    stretch: "fill",
  };

export interface VideoProps {
  /** Video source — remote URL string, { uri } object, or local require() */
  source: VideoSource;
  /** Width of the player */
  width?: number | string;
  /** Height of the player */
  height?: number | string;
  /** How the video fills its bounds */
  resizeMode?: "cover" | "contain" | "stretch";
  /** Start playback automatically */
  autoPlay?: boolean;
  /** Loop the video */
  loop?: boolean;
  /** Mute the audio */
  muted?: boolean;
  /** Show native playback controls */
  showControls?: boolean;
  /** Callback when video is ready to play */
  onLoad?: () => void;
  /** Callback when video fails to load */
  onError?: () => void;
  /** Custom container style */
  style?: StyleProp<ViewStyle>;
}

/** Video player component supporting remote and local sources */
export const Video = ({
  source,
  width = "100%",
  height = 200,
  resizeMode = "contain",
  autoPlay = false,
  loop = false,
  muted = false,
  showControls = true,
  onLoad,
  onError,
  style,
}: VideoProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const player = useVideoPlayer(source, (p) => {
    p.loop = loop;
    p.muted = muted;
    if (autoPlay) {
      p.play();
    }
  });

  useEffect(() => {
    const subscription = player.addListener("statusChange", ({ status }) => {
      if (status === "readyToPlay") {
        setIsLoading(false);
        onLoad?.();
      } else if (status === "error") {
        setIsLoading(false);
        setHasError(true);
        onError?.();
      }
    });
    return () => subscription.remove();
  }, [player, onLoad, onError]);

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
        <Text style={styles.errorText}>Failed to load video</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { width, height }, style]}>
      <VideoView
        player={player}
        style={styles.player}
        contentFit={resizeModeMap[resizeMode]}
        nativeControls={showControls}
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
    backgroundColor: "#000000",
  },
  player: {
    width: "100%",
    height: "100%",
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1C1C1E",
  },
  errorContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1C1C1E",
  },
  errorText: {
    fontSize: 14,
    color: "#FF3B30",
  },
});
