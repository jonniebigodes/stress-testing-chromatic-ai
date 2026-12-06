import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Page, type PageProps } from "./Page";

const meta = {
  title: "Screen",
  component: Page,
} satisfies Meta<PageProps>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const LoggedInLight: Story = {
  args: { user: { name: "Jane Doe" } },
  decorators: [withLightTheme],
};

export const LoggedInDark: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [withDarkTheme],
};

export const LoggedOutLight: Story = {
  decorators: [withLightTheme],
};

export const LoggedOutDark: Story = {
  decorators: [withDarkTheme],
};

export const ShortNameLight: Story = {
  args: { user: { name: "Jo" } },
  decorators: [withLightTheme],
};

export const ShortNameDark: Story = {
  args: {
    user: { name: "Jo" },
  },
  decorators: [withDarkTheme],
};

export const LongNameLight: Story = {
  args: { user: { name: "Alexandra Bartholomew-Henderson" } },
  decorators: [withLightTheme],
};

export const LongNameDark: Story = {
  args: {
    user: { name: "Alexandra Bartholomew-Henderson" },
  },
  decorators: [withDarkTheme],
};

export const SingleNameLight: Story = {
  args: { user: { name: "Jane" } },
  decorators: [withLightTheme],
};

export const SingleNameDark: Story = {
  args: {
    user: { name: "Jane" },
  },
  decorators: [withDarkTheme],
};

export const FullNameLight: Story = {
  args: { user: { name: "John Smith" } },
  decorators: [withLightTheme],
};

export const FullNameDark: Story = {
  args: {
    user: { name: "John Smith" },
  },
  decorators: [withDarkTheme],
};

export const AdminUserLight: Story = {
  args: { user: { name: "Admin" } },
  decorators: [withLightTheme],
};

export const AdminUserDark: Story = {
  args: {
    user: { name: "Admin" },
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320 }}>
      <Page />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320 }}>
      <Page />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600 }}>
      <Page />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600 }}>
      <Page />
    </View>
  ),
};

export const TabletScreenLight: Story = {
  render: () => (
    <View style={{ width: 480 }}>
      <Page />
    </View>
  ),
  decorators: [withLightTheme],
};

export const TabletScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 480 }}>
      <Page />
    </View>
  ),
};

export const ExtraWideScreenLight: Story = {
  render: () => (
    <View style={{ width: 768 }}>
      <Page />
    </View>
  ),
  decorators: [withLightTheme],
};

export const ExtraWideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 768 }}>
      <Page />
    </View>
  ),
};

export const NarrowLoggedInLight: Story = {
  render: (args) => (
    <View style={{ width: 320 }}>
      <Page {...args} />
    </View>
  ),
  args: { user: { name: "Jane Doe" } },
  decorators: [withLightTheme],
};

export const NarrowLoggedInDark: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320 }}>
      <Page {...args} />
    </View>
  ),
};

export const WideLoggedInLight: Story = {
  render: (args) => (
    <View style={{ width: 600 }}>
      <Page {...args} />
    </View>
  ),
  args: { user: { name: "Jane Doe" } },
  decorators: [withLightTheme],
};

export const WideLoggedInDark: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 600 }}>
      <Page {...args} />
    </View>
  ),
};

export const LightBackgroundLight: Story = {
  render: (args) => (
    <View style={{ backgroundColor: "#FFFFFF", flex: 1 }}>
      <Page {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const LightBackgroundDark: Story = {
  render: (args) => (
    <View style={{ backgroundColor: "#FFFFFF", flex: 1 }}>
      <Page {...args} />
    </View>
  ),
  decorators: [withDarkTheme],
};

export const DarkBackgroundLight: Story = {
  render: (args) => (
    <View style={{ backgroundColor: "#0D0D0D", flex: 1 }}>
      <Page {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const DarkBackgroundDark: Story = {
  render: (args) => (
    <View style={{ backgroundColor: "#0D0D0D", flex: 1 }}>
      <Page {...args} />
    </View>
  ),
  decorators: [withDarkTheme],
};

export const GrayBackgroundLight: Story = {
  render: (args) => (
    <View style={{ backgroundColor: "#f5f5f5", flex: 1 }}>
      <Page {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const GrayBackgroundDark: Story = {
  ...GrayBackgroundLight,
  decorators: [withDarkTheme],
};

export const LoggedInGrayBackgroundLight: Story = {
  render: (args) => (
    <View style={{ backgroundColor: "#f5f5f5", flex: 1 }}>
      <Page {...args} />
    </View>
  ),
  args: { user: { name: "Jane Doe" } },
  decorators: [withLightTheme],
};

export const LoggedInGrayBackgroundDark: Story = {
  ...LoggedInGrayBackgroundLight,
  decorators: [withDarkTheme],
};

export const NoPaddingLight: Story = {
  decorators: [
    (Story) => (
      <View style={{ flex: 1 }}>
        <Story />
      </View>
    ),
    withLightTheme,
  ],
};

export const NoPaddingDark: Story = {
  decorators: [
    (Story) => (
      <View style={{ flex: 1 }}>
        <Story />
      </View>
    ),
    withDarkTheme,
  ],
};

export const LargePaddingLight: Story = {
  decorators: [
    (Story) => (
      <View style={{ padding: 80, flex: 1 }}>
        <Story />
      </View>
    ),
    withLightTheme,
  ],
};

export const LargePaddingDark: Story = {
  decorators: [
    (Story) => (
      <View style={{ padding: 80, flex: 1 }}>
        <Story />
      </View>
    ),
    withDarkTheme,
  ],
};

export const SmallPaddingLight: Story = {
  decorators: [
    (Story) => (
      <View style={{ padding: 16, flex: 1 }}>
        <Story />
      </View>
    ),
    withLightTheme,
  ],
};

export const SmallPaddingDark: Story = {
  decorators: [
    (Story) => (
      <View style={{ padding: 16, flex: 1 }}>
        <Story />
      </View>
    ),
    withDarkTheme,
  ],
};

export const NarrowLoggedInLongNameLight: Story = {
  render: (args) => (
    <View style={{ width: 320 }}>
      <Page {...args} />
    </View>
  ),
  args: { user: { name: "Alexandra Bartholomew-Henderson" } },
  decorators: [withLightTheme],
};

export const NarrowLoggedInLongNameDark: Story = {
  args: {
    user: { name: "Alexandra Bartholomew-Henderson" },
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320 }}>
      <Page {...args} />
    </View>
  ),
};

export const WideLoggedInLongNameLight: Story = {
  render: (args) => (
    <View style={{ width: 600 }}>
      <Page {...args} />
    </View>
  ),
  args: { user: { name: "Alexandra Bartholomew-Henderson" } },
  decorators: [withLightTheme],
};

export const WideLoggedInLongNameDark: Story = {
  args: {
    user: { name: "Alexandra Bartholomew-Henderson" },
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 600 }}>
      <Page {...args} />
    </View>
  ),
};

export const LoggedInLargePaddingLight: Story = {
  decorators: [
    (Story) => (
      <View style={{ padding: 80, flex: 1 }}>
        <Story />
      </View>
    ),
    withLightTheme,
  ],
  args: { user: { name: "Jane Doe" } },
};

export const LoggedInLargePaddingDark: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [
    (Story) => (
      <View style={{ padding: 80, flex: 1 }}>
        <Story />
      </View>
    ),
    withDarkTheme,
  ],
};

export const LoggedInNoPaddingLight: Story = {
  decorators: [
    (Story) => (
      <View style={{ flex: 1 }}>
        <Story />
      </View>
    ),
    withLightTheme,
  ],
  args: { user: { name: "Jane Doe" } },
};

export const LoggedInNoPaddingDark: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [
    (Story) => (
      <View style={{ flex: 1 }}>
        <Story />
      </View>
    ),
    withDarkTheme,
  ],
};

export const LoggedInWithEmailNameLight: Story = {
  args: {
    user: { name: "user@example.com" },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithEmailNameDark: Story = {
  args: {
    user: { name: "user@example.com" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInWithUnicodeNameLight: Story = {
  args: {
    user: { name: "José García" },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithUnicodeNameDark: Story = {
  args: {
    user: { name: "José García" },
  },
  decorators: [withDarkTheme],
};
