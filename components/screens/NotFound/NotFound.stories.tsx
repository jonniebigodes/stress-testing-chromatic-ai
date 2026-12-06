import { withDarkTheme, withLightTheme } from '@/.rnstorybook/theme-decorators';
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from 'storybook/test';
import { NotFound } from "./NotFound";

const meta = {
  title: "Screens/NotFound",
  component: NotFound,
  args: {
    onGoHome: fn(),
    onGoBack: fn(),
  }
} satisfies Meta<typeof NotFound>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const WithPathLight: Story = {
  args: {
    path: "/settings/notifications/advanced",
  },
  decorators: [withLightTheme],
};

export const WithPathDark: Story = {
  args: {
    path: "/settings/notifications/advanced",
  },
  decorators: [withDarkTheme],
};

export const WithoutPathLight: Story = {
  decorators: [withLightTheme],
};

export const WithoutPathDark: Story = {
  decorators: [withDarkTheme],
};

export const CustomTitleLight: Story = {
  args: {
    title: "Oops! Not here.",
  },
  decorators: [withLightTheme],
};

export const CustomTitleDark: Story = {
  args: {
    title: "Oops! Not here.",
  },
  decorators: [withDarkTheme],
};

export const LongTitleLight: Story = {
  args: {
    title: "The page you requested could not be located on this server",
  },
  decorators: [withLightTheme],
};

export const LongTitleDark: Story = {
  args: {
    title: "The page you requested could not be located on this server",
  },
  decorators: [withDarkTheme],
};

export const ShortTitleLight: Story = {
  args: {
    title: "Gone",
  },
  decorators: [withLightTheme],
};

export const ShortTitleDark: Story = {
  args: {
    title: "Gone",
  },
  decorators: [withDarkTheme],
};

export const DefaultTitleLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultTitleDark: Story = {
  decorators: [withDarkTheme],
};

export const CustomMessageLight: Story = {
  args: {
    message: "This link may be broken or the page was removed.",
  },
  decorators: [withLightTheme],
};

export const CustomMessageDark: Story = {
  args: {
    message: "This link may be broken or the page was removed.",
  },
  decorators: [withDarkTheme],
};

export const LongMessageLight: Story = {
  args: {
    message:
      "We searched everywhere but could not find the page you requested. It may have been deleted, renamed, or it never existed. Please check the URL and try again, or navigate back to the home page.",
  },
  decorators: [withLightTheme],
};

export const LongMessageDark: Story = {
  args: {
    message:
      "We searched everywhere but could not find the page you requested. It may have been deleted, renamed, or it never existed. Please check the URL and try again, or navigate back to the home page.",
  },
  decorators: [withDarkTheme],
};

export const ShortMessageLight: Story = {
  args: {
    message: "Page not found.",
  },
  decorators: [withLightTheme],
};

export const ShortMessageDark: Story = {
  args: {
    message: "Page not found.",
  },
  decorators: [withDarkTheme],
};

export const NoMessageLight: Story = {
  args: {
    message: "",
  },
  decorators: [withLightTheme],
};

export const NoMessageDark: Story = {
  args: {
    message: "",
  },
  decorators: [withDarkTheme],
};

export const ShortPathLight: Story = {
  args: {
    path: "/404",
  },
  decorators: [withLightTheme],
};

export const ShortPathDark: Story = {
  args: {
    path: "/404",
  },
  decorators: [withDarkTheme],
};

export const LongPathLight: Story = {
  args: {
    path: "/users/settings/notifications/advanced/preferences/display",
  },
  decorators: [withLightTheme],
};

export const LongPathDark: Story = {
  args: {
    path: "/users/settings/notifications/advanced/preferences/display",
  },
  decorators: [withDarkTheme],
};

export const PathWithParamsLight: Story = {
  args: {
    path: "/search?q=react+native&page=2&sort=recent",
  },
  decorators: [withLightTheme],
};

export const PathWithParamsDark: Story = {
  args: {
    path: "/search?q=react+native&page=2&sort=recent",
  },
  decorators: [withDarkTheme],
};

export const NoPathShownLight: Story = {
  decorators: [withLightTheme],
};

export const NoPathShownDark: Story = {
  decorators: [withDarkTheme],
};

export const BothButtonsLight: Story = {
  decorators: [withLightTheme],
};

export const BothButtonsDark: Story = {
  decorators: [withDarkTheme],
};

export const OnlyHomeButtonLight: Story = {
  args: {
    secondaryActionLabel: "",
  },
  decorators: [withLightTheme],
};

export const OnlyHomeButtonDark: Story = {
  args: {
    secondaryActionLabel: "",
  },
  decorators: [withDarkTheme],
};

export const CustomLabelsLight: Story = {
  args: {
    primaryActionLabel: "Take me home",
    secondaryActionLabel: "Go back please",
  },
  decorators: [withLightTheme],
};

export const CustomLabelsDark: Story = {
  args: {
    primaryActionLabel: "Take me home",
    secondaryActionLabel: "Go back please",
  },
  decorators: [withDarkTheme],
};

export const NoCallbacksLight: Story = {
  decorators: [withLightTheme],
};

export const NoCallbacksDark: Story = {

  decorators: [withDarkTheme],
};

export const WithAllCallbacksLight: Story = {
  decorators: [withLightTheme],
};

export const WithAllCallbacksDark: Story = {
  decorators: [withDarkTheme],
};

export const WithNoCallbacksLight: Story = {
  decorators: [withLightTheme],
};

export const WithNoCallbacksDark: Story = {

  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <NotFound />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <NotFound />
    </View>
  ),
  decorators: [withDarkTheme],
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <NotFound />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <NotFound />
    </View>
  ),
};

export const NarrowWithPathLight: Story = {
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <NotFound {...args} />
    </View>
  ),
  args: {
    path: "/settings/notifications",
  },
  decorators: [withLightTheme],
};

export const NarrowWithPathDark: Story = {
  args: {
    path: "/settings/notifications",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <NotFound {...args} />
    </View>
  ),
};

export const VeryLongPathLight: Story = {
  args: {
    path: "/a/very/extremely/deeply/nested/path/that/goes/on/and/on/and/should/wrap",
  },
  decorators: [withLightTheme],
};

export const VeryLongPathDark: Story = {
  args: {
    path: "/a/very/extremely/deeply/nested/path/that/goes/on/and/on/and/should/wrap",
  },
  decorators: [withDarkTheme],
};

export const AllCustomContentLight: Story = {
  args: {
    title: "Resource deleted",
    message: "This item has been permanently removed.",
    path: "/items/123",
    primaryActionLabel: "Browse items",
    secondaryActionLabel: "Contact support",
  },
  decorators: [withLightTheme],
};

export const AllCustomContentDark: Story = {
  args: {
    title: "Resource deleted",
    message: "This item has been permanently removed.",
    path: "/items/123",
    primaryActionLabel: "Browse items",
    secondaryActionLabel: "Contact support",
  },
  decorators: [withDarkTheme],
};

export const SimpleNotFoundLight: Story = {
  args: {
    title: "Page not found",
    message: "The page you're looking for doesn't exist.",
  },
  decorators: [withLightTheme],
};

export const SimpleNotFoundDark: Story = {
  args: {
    title: "Page not found",
    message: "The page you're looking for doesn't exist.",
  },
  decorators: [withDarkTheme],
};
