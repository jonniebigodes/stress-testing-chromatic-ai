import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { Home } from "./Home";
import {
  SampleFeaturedItems,
  SampleFeaturedItemsFiveCards,
  SampleFeaturedItemsLastCard,
  SampleFeaturedItemsLongCardDescriptions,
  SampleFeaturedItemsThreeCards,
} from "./SampleHomeData";
const meta = {
  title: "Screens/Home",
  component: Home,
  args: {
    onNavigateToProfile: fn(),
    onNavigateToDashboard: fn(),
    onNavigateToSettings: fn(),
  },
} satisfies Meta<typeof Home>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const GuestHomeLight: Story = {
  decorators: [withLightTheme],
};

export const GuestHomeDark: Story = {
  decorators: [withDarkTheme],
};

export const AuthenticatedHomeLight: Story = {
  args: {
    user: { name: "Jane Doe", initials: "JD" },
  },
  decorators: [withLightTheme],
};

export const AuthenticatedHomeDark: Story = {
  args: {
    user: { name: "Jane Doe", initials: "JD" },
  },
  decorators: [withDarkTheme],
};

export const LoadingCardsLight: Story = {
  args: { isLoading: true },
  decorators: [withLightTheme],
};

export const LoadingCardsDark: Story = {
  args: {
    isLoading: true,
  },
  decorators: [withDarkTheme],
};

export const LoadingAuthenticatedLight: Story = {
  args: { isLoading: true, user: { name: "Jane", initials: "J" } },
  decorators: [withLightTheme],
};

export const LoadingAuthenticatedDark: Story = {
  args: {
    isLoading: true,
    user: { name: "Jane", initials: "J" },
  },
  decorators: [withDarkTheme],
};

export const ContentLoadedLight: Story = {
  args: { isLoading: false, user: { name: "Jane", initials: "J" } },
  decorators: [withLightTheme],
};

export const ContentLoadedDark: Story = {
  args: {
    isLoading: false,
    user: { name: "Jane", initials: "J" },
  },
  decorators: [withDarkTheme],
};

export const NoFeaturedItemsLight: Story = {
  args: { featuredItems: [] },
  decorators: [withLightTheme],
};

export const NoFeaturedItemsDark: Story = {
  args: {
    featuredItems: [],
  },
  decorators: [withDarkTheme],
};

export const OneFeaturedItemLight: Story = {
  args: {
    featuredItems: SampleFeaturedItemsLastCard,
  },
  decorators: [withLightTheme],
};

export const OneFeaturedItemDark: Story = {
  args: {
    featuredItems: SampleFeaturedItemsLastCard,
  },
  decorators: [withDarkTheme],
};

export const ThreeFeaturedItemsLight: Story = {
  args: {
    featuredItems: SampleFeaturedItemsThreeCards,
  },
  decorators: [withLightTheme],
};

export const ThreeFeaturedItemsDark: Story = {
  args: {
    featuredItems: SampleFeaturedItemsThreeCards,
  },
  decorators: [withDarkTheme],
};

export const ManyFeaturedItemsLight: Story = {
  args: {
    featuredItems: SampleFeaturedItems,
  },
  decorators: [withLightTheme],
};

export const ManyFeaturedItemsDark: Story = {
  args: {
    featuredItems: SampleFeaturedItems,
  },
  decorators: [withDarkTheme],
};

export const NoNotificationsLight: Story = {
  args: { notificationCount: 0 },
  decorators: [withLightTheme],
};

export const NoNotificationsDark: Story = {
  args: {
    notificationCount: 0,
  },
  decorators: [withDarkTheme],
};

export const OneNotificationLight: Story = {
  args: { notificationCount: 1 },
  decorators: [withLightTheme],
};

export const OneNotificationDark: Story = {
  args: {
    notificationCount: 1,
  },
  decorators: [withDarkTheme],
};

export const ManyNotificationsLight: Story = {
  args: { notificationCount: 42 },
  decorators: [withLightTheme],
};

export const ManyNotificationsDark: Story = {
  args: {
    notificationCount: 42,
  },
  decorators: [withDarkTheme],
};

export const LongUserNameLight: Story = {
  args: {
    user: { name: "Alexandra Bartholomew-Henderson", initials: "AB" },
  },
  decorators: [withLightTheme],
};

export const LongUserNameDark: Story = {
  args: {
    user: { name: "Alexandra Bartholomew-Henderson", initials: "AB" },
  },
  decorators: [withDarkTheme],
};

export const ShortUserNameLight: Story = {
  args: {
    user: { name: "Jo", initials: "J" },
  },
  decorators: [withLightTheme],
};

export const ShortUserNameDark: Story = {
  args: {
    user: { name: "Jo", initials: "J" },
  },
  decorators: [withDarkTheme],
};

export const UserWithEmojiLight: Story = {
  args: {
    user: { name: "Jane 🎉", initials: "J🎉" },
  },
  decorators: [withLightTheme],
};

export const UserWithEmojiDark: Story = {
  args: {
    user: { name: "Jane 🎉", initials: "J🎉" },
  },
  decorators: [withDarkTheme],
};

export const UserSingleInitialLight: Story = {
  args: {
    user: { name: "Madonna", initials: "M" },
  },
  decorators: [withLightTheme],
};

export const UserSingleInitialDark: Story = {
  args: {
    user: { name: "Madonna", initials: "M" },
  },
  decorators: [withDarkTheme],
};

export const WithAllNavigationLight: Story = {
  decorators: [withLightTheme],
};

export const WithAllNavigationDark: Story = {
  decorators: [withDarkTheme],
};

export const WithNoNavigationLight: Story = {
  decorators: [withLightTheme],
};

export const WithNoNavigationDark: Story = {
  decorators: [withDarkTheme],
};

export const WithPartialNavigationLight: Story = {
  decorators: [withLightTheme],
};

export const WithPartialNavigationDark: Story = {
  decorators: [withDarkTheme],
};

export const CompactLayoutLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Home />
    </View>
  ),
  decorators: [withLightTheme],
};

export const CompactLayoutDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Home />
    </View>
  ),
};

export const WideLayoutLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Home />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideLayoutDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Home />
    </View>
  ),
};

export const EmptyStateLight: Story = {
  args: {
    featuredItems: [],
    user: { name: "New User", initials: "NU" },
  },
  decorators: [withLightTheme],
};

export const EmptyStateDark: Story = {
  args: {
    featuredItems: [],
    user: { name: "New User", initials: "NU" },
  },
  decorators: [withDarkTheme],
};

export const AllBadgeVariantsLight: Story = {
  args: {
    featuredItems: SampleFeaturedItemsFiveCards,
  },
  decorators: [withLightTheme],
};

export const AllBadgeVariantsDark: Story = {
  args: {
    featuredItems: SampleFeaturedItemsFiveCards,
  },
  decorators: [withDarkTheme],
};

export const LongCardTitlesLight: Story = {
  args: {
    featuredItems: SampleFeaturedItemsFiveCards,
  },
  decorators: [withLightTheme],
};

export const LongCardTitlesDark: Story = {
  args: {
    featuredItems: SampleFeaturedItemsFiveCards,
  },
  decorators: [withDarkTheme],
};

export const LongCardDescriptionsLight: Story = {
  args: {
    featuredItems: SampleFeaturedItemsLongCardDescriptions,
  },
  decorators: [withLightTheme],
};

export const LongCardDescriptionsDark: Story = {
  args: {
    featuredItems: SampleFeaturedItemsLongCardDescriptions,
  },
  decorators: [withDarkTheme],
};

export const MixedCardVariantsLight: Story = {
  args: {
    featuredItems: SampleFeaturedItemsFiveCards,
  },
  decorators: [withLightTheme],
};

export const MixedCardVariantsDark: Story = {
  args: {
    featuredItems: SampleFeaturedItemsFiveCards,
  },
  decorators: [withDarkTheme],
};

export const NotificationBadgeLight: Story = {
  args: {
    notificationCount: 99,
    user: { name: "Jane", initials: "J" },
  },
  decorators: [withLightTheme],
};

export const NotificationBadgeDark: Story = {
  args: {
    notificationCount: 99,
    user: { name: "Jane", initials: "J" },
  },
  decorators: [withDarkTheme],
};

export const AuthenticatedNoNotificationsLight: Story = {
  args: {
    user: { name: "Jane Doe", initials: "JD" },
    notificationCount: 0,
  },
  decorators: [withLightTheme],
};

export const AuthenticatedNoNotificationsDark: Story = {
  args: {
    user: { name: "Jane Doe", initials: "JD" },
    notificationCount: 0,
  },
  decorators: [withDarkTheme],
};
