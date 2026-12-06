import type { Meta, StoryObj } from "@storybook/react-native";

import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import { Video } from "./Video";

// Public domain sample video
const SAMPLE_VIDEO =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

const meta = {
  title: "Video",
  component: Video,
  /* parameters: {
    chromatic: { delay: 2500 },
  }, */
  args: {
    source: { uri: SAMPLE_VIDEO },
  },
} satisfies Meta<typeof Video>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const RemoteVideoDefaultLight: Story = {
  decorators: [withLightTheme],
};

export const RemoteVideoDefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const ResizeModeCoverLight: Story = {
  args: {
    resizeMode: "cover",
  },
  decorators: [withLightTheme],
};

export const ResizeModeCoverDark: Story = {
  args: {
    resizeMode: "cover",
  },
  decorators: [withDarkTheme],
};

export const ResizeModeContainLight: Story = {
  args: {
    resizeMode: "contain",
  },
  decorators: [withLightTheme],
};

export const ResizeModeContainDark: Story = {
  args: {
    resizeMode: "contain",
  },
  decorators: [withDarkTheme],
};

export const ResizeModeStretchLight: Story = {
  args: {
    resizeMode: "stretch",
  },
  decorators: [withLightTheme],
};

export const ResizeModeStretchDark: Story = {
  args: {
    resizeMode: "stretch",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  args: {
    width: 200,
    height: 120,
  },
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  args: {
    width: 200,
    height: 120,
  },
  decorators: [withDarkTheme],
};

export const MediumSizeLight: Story = {
  args: {
    width: 300,
    height: 180,
  },
  decorators: [withLightTheme],
};

export const MediumSizeDark: Story = {
  args: {
    width: 300,
    height: 180,
  },
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  args: {
    width: "100%",
    height: 300,
  },
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  args: {
    width: "100%",
    height: 300,
  },
  decorators: [withDarkTheme],
};

export const FullWidthLight: Story = {
  args: {
    width: "100%",
    height: 250,
  },
  decorators: [withLightTheme],
};

export const FullWidthDark: Story = {
  args: {
    width: "100%",
    height: 250,
  },
  decorators: [withDarkTheme],
};

export const ThumbnailSizeLight: Story = {
  args: {
    width: 120,
    height: 80,
  },
  decorators: [withLightTheme],
};

export const ThumbnailSizeDark: Story = {
  args: {
    width: 120,
    height: 80,
  },
  decorators: [withDarkTheme],
};

export const BannerSizeLight: Story = {
  args: {
    width: "100%",
    height: 100,
    resizeMode: "cover",
  },
  decorators: [withLightTheme],
};

export const BannerSizeDark: Story = {
  args: {
    width: "100%",
    height: 100,
    resizeMode: "cover",
  },
  decorators: [withDarkTheme],
};

export const WideAspectRatioLight: Story = {
  args: {
    width: "100%",
    height: 200,
  },
  decorators: [withLightTheme],
};

export const WideAspectRatioDark: Story = {
  args: {
    width: "100%",
    height: 200,
  },
  decorators: [withDarkTheme],
};

export const TallAspectRatioLight: Story = {
  args: {
    width: 180,
    height: 320,
  },
  decorators: [withLightTheme],
};

export const TallAspectRatioDark: Story = {
  args: {
    width: 180,
    height: 320,
  },
  decorators: [withDarkTheme],
};

export const SquareAspectRatioLight: Story = {
  args: {
    width: 240,
    height: 240,
  },
  decorators: [withLightTheme],
};

export const SquareAspectRatioDark: Story = {
  args: {
    width: 240,
    height: 240,
  },
  decorators: [withDarkTheme],
};

export const AutoPlayLight: Story = {
  args: {
    autoPlay: true,
    muted: true,
  },
  decorators: [withLightTheme],
};

export const AutoPlayDark: Story = {
  args: {
    autoPlay: true,
    muted: true,
  },
  decorators: [withDarkTheme],
};

export const ManualPlayLight: Story = {
  args: {
    autoPlay: false,
    showControls: false,
  },
  decorators: [withLightTheme],
};

export const ManualPlayDark: Story = {
  args: {
    autoPlay: false,
    showControls: false,
  },
  decorators: [withDarkTheme],
};

export const LoopingLight: Story = {
  args: {
    loop: true,
    autoPlay: true,
    muted: true,
  },
  decorators: [withLightTheme],
};

export const LoopingDark: Story = {
  args: {
    loop: true,
    autoPlay: true,
    muted: true,
  },
  decorators: [withDarkTheme],
};

export const MutedLight: Story = {
  args: {
    muted: true,
    showControls: true,
  },
  decorators: [withLightTheme],
};

export const MutedDark: Story = {
  args: {
    muted: true,
    showControls: true,
  },
  decorators: [withDarkTheme],
};

export const MutedLoopingLight: Story = {
  args: {
    muted: true,
    loop: true,
    autoPlay: true,
  },
  decorators: [withLightTheme],
};

export const MutedLoopingDark: Story = {
  args: {
    muted: true,
    loop: true,
    autoPlay: true,
  },
  decorators: [withDarkTheme],
};

export const WithControlsLight: Story = {
  args: {
    showControls: true,
  },
  decorators: [withLightTheme],
};

export const WithControlsDark: Story = {
  args: {
    showControls: true,
  },
  decorators: [withDarkTheme],
};

export const WithoutControlsLight: Story = {
  args: {
    showControls: false,
    autoPlay: true,
    muted: true,
  },
  decorators: [withLightTheme],
};

export const WithoutControlsDark: Story = {
  args: {
    showControls: false,
    autoPlay: true,
    muted: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorStateLight: Story = {
  args: {
    source: {
      uri: "https://invalid-url-that-will-fail.com/video.mp4",
    },
  },
  decorators: [withLightTheme],
};

export const ErrorStateDark: Story = {
  args: {
    source: {
      uri: "https://invalid-url-that-will-fail.com/video.mp4",
    },
  },
  decorators: [withDarkTheme],
};

export const RoundedCornersLight: Story = {
  args: {
    source: { uri: SAMPLE_VIDEO },
    width: 300,
    height: 180,
    style: { borderRadius: 16 },
  },
  decorators: [withLightTheme],
};

export const RoundedCornersDark: Story = {
  args: {
    source: { uri: SAMPLE_VIDEO },
    width: 300,
    height: 180,
    style: { borderRadius: 16 },
  },
  decorators: [withDarkTheme],
};

export const CircularVideoLight: Story = {
  args: {
    source: { uri: SAMPLE_VIDEO },
    width: 200,
    height: 200,
    style: { borderRadius: 100 },
  },
  decorators: [withLightTheme],
};

export const CircularVideoDark: Story = {
  args: {
    source: { uri: SAMPLE_VIDEO },
    width: 200,
    height: 200,
    style: { borderRadius: 100 },
  },
  decorators: [withDarkTheme],
};

export const WithBorderLight: Story = {
  args: {
    width: "100%",
    height: 200,
    style: { borderWidth: 2, borderColor: "#007AFF" },
  },
  decorators: [withLightTheme],
};

export const WithBorderDark: Story = {
  args: {
    width: "100%",
    height: 200,
    style: { borderWidth: 2, borderColor: "#007AFF" },
  },
  decorators: [withDarkTheme],
};

export const WithShadowLight: Story = {
  args: {
    width: "100%",
    height: 200,
    style: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 8,
    },
  },
  decorators: [withLightTheme],
};

export const WithShadowDark: Story = {
  args: {
    width: "100%",
    height: 200,
    style: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 8,
    },
  },
  decorators: [withDarkTheme],
};

export const PortraitLight: Story = {
  args: {
    width: 180,
    height: 320,
    resizeMode: "cover",
  },
  decorators: [withLightTheme],
};

export const PortraitDark: Story = {
  args: {
    width: 180,
    height: 320,
    resizeMode: "cover",
  },
  decorators: [withDarkTheme],
};

export const LandscapeLight: Story = {
  args: {
    width: 300,
    height: 170,
    resizeMode: "cover",
  },
  decorators: [withLightTheme],
};

export const LandscapeDark: Story = {
  args: {
    width: 300,
    height: 170,
    resizeMode: "cover",
  },
  decorators: [withDarkTheme],
};

export const AutoPlayLoopLight: Story = {
  args: {
    source: {
      uri: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    },
    autoPlay: true,
    loop: true,
    width: 300,
    height: 170,
  },
  decorators: [withLightTheme],
};

export const AutoPlayLoopDark: Story = {
  args: {
    source: {
      uri: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    },
    autoPlay: true,
    loop: true,
    width: 300,
    height: 170,
  },
  decorators: [withDarkTheme],
};
