import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";
import { Image } from "./Image";

const meta = {
  title: "Image",
  component: Image,
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-400x300/400/300" },
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const RemoteImageDefaultLight: Story = {
  decorators: [withLightTheme],
};

export const RemoteImageDefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const RemoteImageCoverLight: Story = {
  args: {
    resizeMode: "cover",
  },
  decorators: [withLightTheme],
};

export const RemoteImageCoverDark: Story = {
  args: {
    resizeMode: "cover",
  },
  decorators: [withDarkTheme],
};

export const RemoteImageContainLight: Story = {
  args: {
    resizeMode: "contain",
  },
  decorators: [withLightTheme],
};

export const RemoteImageContainDark: Story = {
  args: {
    resizeMode: "contain",
  },
  decorators: [withDarkTheme],
};

export const RemoteImageStretchLight: Story = {
  args: {
    resizeMode: "stretch",
  },
  decorators: [withLightTheme],
};

export const RemoteImageStretchDark: Story = {
  args: {
    resizeMode: "stretch",
  },
  decorators: [withDarkTheme],
};

export const RemoteImageCenterLight: Story = {
  args: {
    resizeMode: "center",
  },
  decorators: [withLightTheme],
};

export const RemoteImageCenterDark: Story = {
  args: {
    resizeMode: "center",
  },
  decorators: [withDarkTheme],
};

export const SmallSquareLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-200x200/200/200" },
    width: 100,
    height: 100,
  },
  decorators: [withLightTheme],
};

export const SmallSquareDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-200x200/200/200" },
    width: 100,
    height: 100,
  },
  decorators: [withDarkTheme],
};

export const MediumSquareLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-300x300/300/300" },
    width: 200,
    height: 200,
  },
  decorators: [withLightTheme],
};

export const MediumSquareDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-300x300/300/300" },
    width: 200,
    height: 200,
  },
  decorators: [withDarkTheme],
};

export const LargeSquareLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-500x500/500/500" },
    width: 300,
    height: 300,
  },
  decorators: [withLightTheme],
};

export const LargeSquareDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-500x500/500/500" },
    width: 300,
    height: 300,
  },
  decorators: [withDarkTheme],
};

export const WideAspectRatioLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-800x400/800/400" },
    width: "100%",
    height: 150,
  },
  decorators: [withLightTheme],
};

export const WideAspectRatioDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-800x400/800/400" },
    width: "100%",
    height: 150,
  },
  decorators: [withDarkTheme],
};

export const TallAspectRatioLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-400x800/400/800" },
    width: 150,
    height: 300,
  },
  decorators: [withLightTheme],
};

export const TallAspectRatioDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-400x800/400/800" },
    width: 150,
    height: 300,
  },
  decorators: [withDarkTheme],
};

export const FullWidthLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-800x600/800/600" },
    width: "100%",
    height: 250,
  },
  decorators: [withLightTheme],
};

export const FullWidthDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-800x600/800/600" },
    width: "100%",
    height: 250,
  },
  decorators: [withDarkTheme],
};

export const CustomWidthLight: Story = {
  args: {
    width: 250,
    height: 150,
  },
  decorators: [withLightTheme],
};

export const CustomWidthDark: Story = {
  args: {
    width: 250,
    height: 150,
  },
  decorators: [withDarkTheme],
};

export const RoundedCornersLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-400x400/400/400" },
    width: 200,
    height: 200,
    style: { borderRadius: 12 },
  },
  decorators: [withLightTheme],
};

export const RoundedCornersDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-400x400/400/400" },
    width: 200,
    height: 200,
    style: { borderRadius: 12 },
  },
  decorators: [withDarkTheme],
};

export const CircularImageLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-300x300/300/300" },
    width: 120,
    height: 120,
    style: { borderRadius: 60 },
  },
  decorators: [withLightTheme],
};

export const CircularImageDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-300x300/300/300" },
    width: 120,
    height: 120,
    style: { borderRadius: 60 },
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
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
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
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
  },
  decorators: [withDarkTheme],
};

export const ThumbnailSizeLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-100x100/100/100" },
    width: 50,
    height: 50,
  },
  decorators: [withLightTheme],
};

export const ThumbnailSizeDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-100x100/100/100" },
    width: 50,
    height: 50,
  },
  decorators: [withDarkTheme],
};

export const BannerSizeLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-1200x400/1200/400" },
    width: "100%",
    height: 100,
    resizeMode: "cover",
  },
  decorators: [withLightTheme],
};

export const BannerSizeDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-1200x400/1200/400" },
    width: "100%",
    height: 100,
    resizeMode: "cover",
  },
  decorators: [withDarkTheme],
};

export const ErrorStateLight: Story = {
  args: {
    source: { uri: "https://invalid-url-that-will-fail.com/image.jpg" },
    width: "100%",
    height: 200,
  },
  decorators: [withLightTheme],
};

export const ErrorStateDark: Story = {
  args: {
    source: { uri: "https://invalid-url-that-will-fail.com/image.jpg" },
    width: "100%",
    height: 200,
  },
  decorators: [withDarkTheme],
};

export const WithCustomFallbackLight: Story = {
  args: {
    source: { uri: "https://invalid-url.com/image.jpg" },
    width: "100%",
    height: 200,
  },
  render: (args) => (
    <Image
      {...args}
      fallback={
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#E5E5EA",
          }}
        >
          <Text style={{ fontSize: 16, color: "#8E8E93" }}>No Image</Text>
        </View>
      }
    />
  ),
  decorators: [withLightTheme],
};

export const WithCustomFallbackDark: Story = {
  args: {
    source: { uri: "https://invalid-url.com/image.jpg" },
    width: "100%",
    height: 200,
  },
  decorators: [withDarkTheme],
};

export const LazyLoadingLight: Story = {
  args: {
    loading: "lazy",
  },
  decorators: [withLightTheme],
};

export const LazyLoadingDark: Story = {
  args: {
    loading: "lazy",
  },
  decorators: [withDarkTheme],
};

export const EagerLoadingLight: Story = {
  args: {
    loading: "eager",
  },
  decorators: [withLightTheme],
};

export const EagerLoadingDark: Story = {
  args: {
    loading: "eager",
  },
  decorators: [withDarkTheme],
};

export const PortraitLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-300x500/300/500" },
    width: 180,
    height: 300,
  },
  decorators: [withLightTheme],
};

export const PortraitDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-300x500/300/500" },
    width: 180,
    height: 300,
  },
  decorators: [withDarkTheme],
};

export const LandscapeLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-600x300/600/300" },
    width: 300,
    height: 150,
  },
  decorators: [withLightTheme],
};

export const LandscapeDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-600x300/600/300" },
    width: 300,
    height: 150,
  },
  decorators: [withDarkTheme],
};

export const MinimalHeightLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-400x100/400/100" },
    width: "100%",
    height: 50,
  },
  decorators: [withLightTheme],
};

export const MinimalHeightDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-400x100/400/100" },
    width: "100%",
    height: 50,
  },
  decorators: [withDarkTheme],
};

export const MaxHeightLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-400x800/400/800" },
    width: "100%",
    height: 400,
    resizeMode: "cover",
  },
  decorators: [withLightTheme],
};

export const MaxHeightDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-400x800/400/800" },
    width: "100%",
    height: 400,
    resizeMode: "cover",
  },
  decorators: [withDarkTheme],
};

export const WithPaddingLight: Story = {
  args: {
    width: "100%",
    height: 200,
    style: { padding: 8, backgroundColor: "#FFFFFF" },
  },
  decorators: [withLightTheme],
};

export const WithPaddingDark: Story = {
  args: {
    width: "100%",
    height: 200,
    style: { padding: 8, backgroundColor: "#FFFFFF" },
  },
  decorators: [withDarkTheme],
};

export const FullWidthStretchLight: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-800x600/800/600" },
    width: "100%",
    height: 250,
    resizeMode: "stretch",
  },
  decorators: [withLightTheme],
};

export const FullWidthStretchDark: Story = {
  args: {
    source: { uri: "https://picsum.photos/seed/rn-sb-800x600/800/600" },
    width: "100%",
    height: 250,
    resizeMode: "stretch",
  },
  decorators: [withDarkTheme],
};
