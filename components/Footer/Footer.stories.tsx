import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Pressable, Text, View } from "react-native";
import { Footer } from "./Footer";

const meta = {
  title: "Footer",
  component: Footer,
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    text: "© 2024 Company Name. All rights reserved.",
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    text: "© 2024 Company Name. All rights reserved.",
  },
  decorators: [withDarkTheme],
};

export const WithSubtextLight: Story = {
  args: {
    text: "© 2024 Company Name",
    subtext: "Version 1.0.0",
  },
  decorators: [withLightTheme],
};

export const WithSubtextDark: Story = {
  args: {
    text: "© 2024 Company Name",
    subtext: "Version 1.0.0",
  },
  decorators: [withDarkTheme],
};

export const AlignLeftLight: Story = {
  args: {
    text: "© 2024 Company Name",
    align: "left",
  },
  decorators: [withLightTheme],
};

export const AlignLeftDark: Story = {
  args: {
    text: "© 2024 Company Name",
    align: "left",
  },
  decorators: [withDarkTheme],
};

export const AlignCenterLight: Story = {
  args: {
    text: "© 2024 Company Name",
    align: "center",
  },
  decorators: [withLightTheme],
};

export const AlignCenterDark: Story = {
  args: {
    text: "© 2024 Company Name",
    align: "center",
  },
  decorators: [withDarkTheme],
};

export const AlignRightLight: Story = {
  args: {
    text: "© 2024 Company Name",
    align: "right",
  },
  decorators: [withLightTheme],
};

export const AlignRightDark: Story = {
  args: {
    text: "© 2024 Company Name",
    align: "right",
  },
  decorators: [withDarkTheme],
};

export const MinimalVariantLight: Story = {
  args: {
    text: "© 2024 Company Name",
    variant: "minimal",
  },
  decorators: [withLightTheme],
};

export const MinimalVariantDark: Story = {
  args: {
    text: "© 2024 Company Name",
    variant: "minimal",
  },
  decorators: [withDarkTheme],
};

export const BorderedVariantLight: Story = {
  args: {
    text: "© 2024 Company Name",
    variant: "bordered",
  },
  decorators: [withLightTheme],
};

export const BorderedVariantDark: Story = {
  args: {
    text: "© 2024 Company Name",
    variant: "bordered",
  },
  decorators: [withDarkTheme],
};

export const DefaultVariantLight: Story = {
  args: {
    text: "© 2024 Company Name",
    variant: "default",
  },
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    text: "© 2024 Company Name",
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const WithCustomLeftLight: Story = {
  render: (args) => (
    <Footer
      {...args}
      left={
        <Text style={{ fontSize: 12, color: "#8E8E93" }}>Left Content</Text>
      }
    />
  ),
  decorators: [withLightTheme],
};

export const WithCustomLeftDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <Footer
      {...args}
      left={
        <Text style={{ fontSize: 12, color: "#8E8E93" }}>Left Content</Text>
      }
    />
  ),
};

export const WithCustomCenterLight: Story = {
  render: (args) => (
    <Footer
      {...args}
      center={
        <Text style={{ fontSize: 12, color: "#8E8E93" }}>Center Content</Text>
      }
    />
  ),
  decorators: [withLightTheme],
};

export const WithCustomCenterDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <Footer
      {...args}
      center={
        <Text style={{ fontSize: 12, color: "#8E8E93" }}>Center Content</Text>
      }
    />
  ),
};

export const WithCustomRightLight: Story = {
  render: (args) => (
    <Footer
      {...args}
      right={
        <Text style={{ fontSize: 12, color: "#8E8E93" }}>Right Content</Text>
      }
    />
  ),
  decorators: [withLightTheme],
};

export const WithCustomRightDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <Footer
      {...args}
      right={
        <Text style={{ fontSize: 12, color: "#8E8E93" }}>Right Content</Text>
      }
    />
  ),
};

export const ThreeColumnLight: Story = {
  render: (args) => (
    <Footer
      {...args}
      left={<Text style={{ fontSize: 12, color: "#8E8E93" }}>© 2024</Text>}
      center={
        <Text style={{ fontSize: 12, color: "#8E8E93" }}>Company Name</Text>
      }
      right={<Text style={{ fontSize: 12, color: "#8E8E93" }}>v1.0.0</Text>}
    />
  ),
  decorators: [withLightTheme],
};

export const ThreeColumnDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <Footer
      {...args}
      left={<Text style={{ fontSize: 12, color: "#8E8E93" }}>© 2024</Text>}
      center={
        <Text style={{ fontSize: 12, color: "#8E8E93" }}>Company Name</Text>
      }
      right={<Text style={{ fontSize: 12, color: "#8E8E93" }}>v1.0.0</Text>}
    />
  ),
};

export const WithLinksLight: Story = {
  render: (args) => (
    <Footer
      {...args}
      left={
        <Pressable>
          <Text style={{ fontSize: 12, color: "#007AFF" }}>Privacy</Text>
        </Pressable>
      }
      center={<Text style={{ fontSize: 12, color: "#8E8E93" }}>© 2024</Text>}
      right={
        <Pressable>
          <Text style={{ fontSize: 12, color: "#007AFF" }}>Terms</Text>
        </Pressable>
      }
    />
  ),
  decorators: [withLightTheme],
};

export const WithLinksDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <Footer
      {...args}
      left={
        <Pressable>
          <Text style={{ fontSize: 12, color: "#007AFF" }}>Privacy</Text>
        </Pressable>
      }
      center={<Text style={{ fontSize: 12, color: "#8E8E93" }}>© 2024</Text>}
      right={
        <Pressable>
          <Text style={{ fontSize: 12, color: "#007AFF" }}>Terms</Text>
        </Pressable>
      }
    />
  ),
};

export const LongTextLight: Story = {
  args: {
    text: "© 2024 Company Name. All rights reserved worldwide. This product is protected by copyright and distributed under licenses.",
    align: "center",
  },
  decorators: [withLightTheme],
};

export const LongTextDark: Story = {
  args: {
    text: "© 2024 Company Name. All rights reserved worldwide. This product is protected by copyright and distributed under licenses.",
    align: "center",
  },
  decorators: [withDarkTheme],
};

export const ShortTextLight: Story = {
  args: {
    text: "© 2024",
    align: "center",
  },
  decorators: [withLightTheme],
};

export const ShortTextDark: Story = {
  args: {
    text: "© 2024",
    align: "center",
  },
  decorators: [withDarkTheme],
};

export const MultilineSubtextLight: Story = {
  args: {
    text: "© 2024 Company Name",
    subtext: "Version 1.0.0 | Build 12345 | Released 2024-01-15",
    align: "center",
  },
  decorators: [withLightTheme],
};

export const MultilineSubtextDark: Story = {
  args: {
    text: "© 2024 Company Name",
    subtext: "Version 1.0.0 | Build 12345 | Released 2024-01-15",
    align: "center",
  },
  decorators: [withDarkTheme],
};

export const OnlySubtextLight: Story = {
  args: {
    subtext: "Version 1.0.0",
    align: "center",
  },
  decorators: [withLightTheme],
};

export const OnlySubtextDark: Story = {
  args: {
    subtext: "Version 1.0.0",
    align: "center",
  },
  decorators: [withDarkTheme],
};

export const WithEmojiLight: Story = {
  args: {
    text: "Made with ❤️ by Our Team",
    align: "center",
  },
  decorators: [withLightTheme],
};

export const WithEmojiDark: Story = {
  args: {
    text: "Made with ❤️ by Our Team",
    align: "center",
  },
  decorators: [withDarkTheme],
};

export const WithSocialIconsLight: Story = {
  render: (args) => (
    <Footer
      {...args}
      center={
        <View
          style={{ flexDirection: "row", gap: 16, justifyContent: "center" }}
        >
          <Text style={{ fontSize: 16 }}>𝕏</Text>
          <Text style={{ fontSize: 16 }}>📘</Text>
          <Text style={{ fontSize: 16 }}>📷</Text>
        </View>
      }
    />
  ),
  decorators: [withLightTheme],
};

export const WithSocialIconsDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <Footer
      {...args}
      center={
        <View
          style={{ flexDirection: "row", gap: 16, justifyContent: "center" }}
        >
          <Text style={{ fontSize: 16 }}>𝕏</Text>
          <Text style={{ fontSize: 16 }}>📘</Text>
          <Text style={{ fontSize: 16 }}>📷</Text>
        </View>
      }
    />
  ),
};

export const NavigationLight: Story = {
  render: (args) => (
    <Footer
      {...args}
      center={
        <View
          style={{ flexDirection: "row", gap: 12, justifyContent: "center" }}
        >
          <Pressable>
            <Text style={{ fontSize: 12, color: "#007AFF" }}>About</Text>
          </Pressable>
          <Text style={{ fontSize: 12, color: "#C7C7CC" }}>·</Text>
          <Pressable>
            <Text style={{ fontSize: 12, color: "#007AFF" }}>Contact</Text>
          </Pressable>
          <Text style={{ fontSize: 12, color: "#C7C7CC" }}>·</Text>
          <Pressable>
            <Text style={{ fontSize: 12, color: "#007AFF" }}>Help</Text>
          </Pressable>
        </View>
      }
    />
  ),
  decorators: [withLightTheme],
};

export const NavigationDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <Footer
      {...args}
      center={
        <View
          style={{ flexDirection: "row", gap: 12, justifyContent: "center" }}
        >
          <Pressable>
            <Text style={{ fontSize: 12, color: "#007AFF" }}>About</Text>
          </Pressable>
          <Text style={{ fontSize: 12, color: "#C7C7CC" }}>·</Text>
          <Pressable>
            <Text style={{ fontSize: 12, color: "#007AFF" }}>Contact</Text>
          </Pressable>
          <Text style={{ fontSize: 12, color: "#C7C7CC" }}>·</Text>
          <Pressable>
            <Text style={{ fontSize: 12, color: "#007AFF" }}>Help</Text>
          </Pressable>
        </View>
      }
    />
  ),
};

export const SimpleVersionLight: Story = {
  args: {
    text: "v1.0.0",
    variant: "minimal",
    align: "right",
  },
  decorators: [withLightTheme],
};

export const SimpleVersionDark: Story = {
  args: {
    text: "v1.0.0",
    variant: "minimal",
    align: "right",
  },
  decorators: [withDarkTheme],
};

export const SimpleCopyrightLight: Story = {
  args: {
    text: "© 2024",
    variant: "minimal",
    align: "left",
  },
  decorators: [withLightTheme],
};

export const SimpleCopyrightDark: Story = {
  args: {
    text: "© 2024",
    variant: "minimal",
    align: "left",
  },
  decorators: [withDarkTheme],
};

export const WithButtonsLight: Story = {
  render: (args) => (
    <Footer
      {...args}
      left={
        <Pressable
          style={{
            paddingVertical: 6,
            paddingHorizontal: 12,
            backgroundColor: "#007AFF",
            borderRadius: 4,
          }}
        >
          <Text style={{ fontSize: 12, color: "white" }}>Help</Text>
        </Pressable>
      }
      right={
        <Pressable
          style={{
            paddingVertical: 6,
            paddingHorizontal: 12,
            backgroundColor: "#34C759",
            borderRadius: 4,
          }}
        >
          <Text style={{ fontSize: 12, color: "white" }}>Feedback</Text>
        </Pressable>
      }
    />
  ),
  decorators: [withLightTheme],
};

export const WithButtonsDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <Footer
      {...args}
      left={
        <Pressable
          style={{
            paddingVertical: 6,
            paddingHorizontal: 12,
            backgroundColor: "#007AFF",
            borderRadius: 4,
          }}
        >
          <Text style={{ fontSize: 12, color: "white" }}>Help</Text>
        </Pressable>
      }
      right={
        <Pressable
          style={{
            paddingVertical: 6,
            paddingHorizontal: 12,
            backgroundColor: "#34C759",
            borderRadius: 4,
          }}
        >
          <Text style={{ fontSize: 12, color: "white" }}>Feedback</Text>
        </Pressable>
      }
    />
  ),
};

export const MinimalLight: Story = {
  args: {
    text: "Powered by React Native",
    variant: "minimal",
    align: "center",
  },
  decorators: [withLightTheme],
};

export const MinimalDark: Story = {
  args: {
    text: "Powered by React Native",
    variant: "minimal",
    align: "center",
  },
  decorators: [withDarkTheme],
};

export const EmptyLight: Story = {
  args: {
    variant: "minimal",
  },
  decorators: [withLightTheme],
};

export const EmptyDark: Story = {
  args: {
    variant: "minimal",
  },
  decorators: [withDarkTheme],
};

export const MinimalWithSubtextLight: Story = {
  args: {
    variant: "minimal",
    text: "© 2024 Company",
    subtext: "All rights reserved",
  },
  decorators: [withLightTheme],
};

export const MinimalWithSubtextDark: Story = {
  args: {
    variant: "minimal",
    text: "© 2024 Company",
    subtext: "All rights reserved",
  },
  decorators: [withDarkTheme],
};
