import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Notifications } from "./Notifications";
import {
  SampleLongTitleNotification,
  SampleNotifications,
  SampleNotificationsAllRead,
  SampleNotificationsOrders,
  SampleNotificationsPromos,
  SampleNotificationsSocial,
  SampleNotificationsSystem,
  SampleNotificationsUnread,
  SampleThreeNotifications,
} from "./SampleNotificationsData";

const meta = {
  title: "Screens/Notifications",
  component: Notifications,
} satisfies Meta<typeof Notifications>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const LoadingLight: Story = {
  args: { isLoading: true },
  decorators: [withLightTheme],
};

export const LoadingDark: Story = {
  args: {
    isLoading: true,
  },
  decorators: [withDarkTheme],
};

export const EmptyLight: Story = {
  args: { notifications: [] },
  decorators: [withLightTheme],
};

export const EmptyDark: Story = {
  args: {
    notifications: [],
  },
  decorators: [withDarkTheme],
};

export const AllReadLight: Story = {
  args: {
    notifications: SampleNotificationsAllRead,
    unreadCount: 0,
  },
  decorators: [withLightTheme],
};

export const AllReadDark: Story = {
  args: {
    notifications: SampleNotificationsAllRead,
    unreadCount: 0,
  },
  decorators: [withDarkTheme],
};

export const ZeroUnreadLight: Story = {
  args: { unreadCount: 0 },
  decorators: [withLightTheme],
};

export const ZeroUnreadDark: Story = {
  args: {
    unreadCount: 0,
  },
  decorators: [withDarkTheme],
};

export const OneUnreadLight: Story = {
  args: { unreadCount: 1 },
  decorators: [withLightTheme],
};

export const OneUnreadDark: Story = {
  args: {
    unreadCount: 1,
  },
  decorators: [withDarkTheme],
};

export const TenUnreadLight: Story = {
  args: { unreadCount: 10 },
  decorators: [withLightTheme],
};

export const TenUnreadDark: Story = {
  args: {
    unreadCount: 10,
  },
  decorators: [withDarkTheme],
};

export const HighUnreadCountLight: Story = {
  args: { unreadCount: 142 },
  decorators: [withLightTheme],
};

export const HighUnreadCountDark: Story = {
  args: {
    unreadCount: 142,
  },
  decorators: [withDarkTheme],
};

export const OrderNotificationsOnlyLight: Story = {
  args: {
    notifications: SampleNotificationsOrders,
  },
  decorators: [withLightTheme],
};

export const OrderNotificationsOnlyDark: Story = {
  args: {
    notifications: SampleNotificationsOrders,
  },
  decorators: [withDarkTheme],
};

export const PromoNotificationsOnlyLight: Story = {
  args: {
    notifications: SampleNotificationsPromos,
  },
  decorators: [withLightTheme],
};

export const PromoNotificationsOnlyDark: Story = {
  args: {
    notifications: SampleNotificationsPromos,
  },
  decorators: [withDarkTheme],
};

export const SystemNotificationsOnlyLight: Story = {
  args: {
    notifications: SampleNotificationsSystem,
  },
  decorators: [withLightTheme],
};

export const SystemNotificationsOnlyDark: Story = {
  args: {
    notifications: SampleNotificationsSystem,
  },
  decorators: [withDarkTheme],
};

export const SocialNotificationsOnlyLight: Story = {
  args: {
    notifications: SampleNotificationsSocial,
  },
  decorators: [withLightTheme],
};

export const SocialNotificationsOnlyDark: Story = {
  args: {
    notifications: SampleNotificationsSocial,
  },
  decorators: [withDarkTheme],
};

export const MixedTypesLight: Story = {
  decorators: [withLightTheme],
};

export const MixedTypesDark: Story = {
  decorators: [withDarkTheme],
};

export const FilterAllLight: Story = {
  args: { filterType: "all" },
  decorators: [withLightTheme],
};

export const FilterAllDark: Story = {
  args: {
    filterType: "all",
  },
  decorators: [withDarkTheme],
};

export const FilterUnreadLight: Story = {
  args: { filterType: "unread" },
  decorators: [withLightTheme],
};

export const FilterUnreadDark: Story = {
  args: {
    filterType: "unread",
  },
  decorators: [withDarkTheme],
};

export const FilterOrdersLight: Story = {
  args: { filterType: "orders" },
  decorators: [withLightTheme],
};

export const FilterOrdersDark: Story = {
  args: {
    filterType: "orders",
  },
  decorators: [withDarkTheme],
};

export const FilterPromosLight: Story = {
  args: { filterType: "promos" },
  decorators: [withLightTheme],
};

export const FilterPromosDark: Story = {
  args: {
    filterType: "promos",
  },
  decorators: [withDarkTheme],
};

export const FilterSystemLight: Story = {
  args: { filterType: "system" },
  decorators: [withLightTheme],
};

export const FilterSystemDark: Story = {
  args: {
    filterType: "system",
  },
  decorators: [withDarkTheme],
};

export const SingleNotificationLight: Story = {
  args: {
    notifications: [
      {
        id: "1",
        type: "order",
        title: "Order Shipped",
        body: "Your order is on the way!",
        time: "5m ago",
        read: false,
        badge: "New",
        badgeVariant: "primary",
      },
    ],
    unreadCount: 1,
  },
  decorators: [withLightTheme],
};

export const SingleNotificationDark: Story = {
  args: {
    notifications: [
      {
        id: "1",
        type: "order",
        title: "Order Shipped",
        body: "Your order is on the way!",
        time: "5m ago",
        read: false,
        badge: "New",
        badgeVariant: "primary",
      },
    ],
    unreadCount: 1,
  },
  decorators: [withDarkTheme],
};

export const ThreeNotificationsLight: Story = {
  args: {
    notifications: SampleThreeNotifications,
  },
  decorators: [withLightTheme],
};

export const ThreeNotificationsDark: Story = {
  args: {
    notifications: SampleThreeNotifications,
  },
  decorators: [withDarkTheme],
};

export const ManyNotificationsLight: Story = {
  args: {
    notifications: SampleNotifications,
  },
  decorators: [withLightTheme],
};

export const ManyNotificationsDark: Story = {
  args: {
    notifications: SampleNotifications,
  },
  decorators: [withDarkTheme],
};

export const AllUnreadLight: Story = {
  args: {
    notifications: SampleNotificationsUnread,
    unreadCount: 3,
  },
  decorators: [withLightTheme],
};

export const AllUnreadDark: Story = {
  args: {
    notifications: SampleNotificationsUnread,
    unreadCount: 3,
  },
  decorators: [withDarkTheme],
};

export const AllReadItemsLight: Story = {
  args: {
    notifications: SampleNotificationsAllRead,
    unreadCount: 0,
  },
  decorators: [withLightTheme],
};

export const AllReadItemsDark: Story = {
  args: {
    notifications: SampleNotificationsAllRead,
    unreadCount: 0,
  },
  decorators: [withDarkTheme],
};

export const MixedReadUnreadLight: Story = {
  args: {
    notifications: SampleNotifications,
    unreadCount: 2,
  },
  decorators: [withLightTheme],
};

export const MixedReadUnreadDark: Story = {
  args: {
    notifications: SampleNotifications,
    unreadCount: 2,
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Notifications />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Notifications />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Notifications />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Notifications />
    </View>
  ),
};

export const LongNotificationTitleLight: Story = {
  args: {
    notifications: SampleLongTitleNotification,
  },
  decorators: [withLightTheme],
};

export const LongNotificationTitleDark: Story = {
  args: {
    notifications: SampleLongTitleNotification,
  },
  decorators: [withDarkTheme],
};

export const LongNotificationBodyLight: Story = {
  args: {
    notifications: SampleThreeNotifications,
  },
  decorators: [withLightTheme],
};

export const LongNotificationBodyDark: Story = {
  args: {
    notifications: SampleThreeNotifications,
  },
  decorators: [withDarkTheme],
};

export const EmptyBodyNotificationLight: Story = {
  args: {
    notifications: [
      {
        id: "1",
        type: "system",
        title: "Quick Update",
        body: "",
        time: "5m ago",
        read: false,
      },
    ],
  },
  decorators: [withLightTheme],
};

export const EmptyBodyNotificationDark: Story = {
  args: {
    notifications: [
      {
        id: "1",
        type: "system",
        title: "Quick Update",
        body: "",
        time: "5m ago",
        read: false,
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const BadgeVariantsAllLight: Story = {
  args: {
    notifications: SampleNotifications,
  },
  decorators: [withLightTheme],
};

export const BadgeVariantsAllDark: Story = {
  args: {
    notifications: SampleNotifications,
  },
  decorators: [withDarkTheme],
};

export const LoadingWithUnreadCountLight: Story = {
  args: {
    isLoading: true,
    unreadCount: 3,
  },
  decorators: [withLightTheme],
};

export const LoadingWithUnreadCountDark: Story = {
  args: {
    isLoading: true,
    unreadCount: 3,
  },
  decorators: [withDarkTheme],
};
