import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Messages } from "./Messages";
import {
  SampleConversations,
  SampleConversationsEmojis,
  SampleConversationsLongLastMessage,
  SampleConversationsNow,
  SampleConversationsShortLastMessage,
  SampleConversationsThreeConversations,
  SampleConversationsVeryOldTimestamp,
  SampleConversationsWithAllOffline,
  SampleConversationsWithAllOnline,
  SampleConversationsWithHighUnreadCount,
  SampleConversationsWithUnreadCount,
  SampleConversationsWithZeroUnreadCount,
} from "./SampleMessageData";

const meta = {
  title: "Screens/Messages",
  component: Messages,
} satisfies Meta<typeof Messages>;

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
  args: { conversations: [] },
  decorators: [withLightTheme],
};

export const EmptyDark: Story = {
  args: {
    conversations: [],
  },
  decorators: [withDarkTheme],
};

export const ForcedEmptyLight: Story = {
  args: { isEmpty: true },
  decorators: [withLightTheme],
};

export const ForcedEmptyDark: Story = {
  args: {
    isEmpty: true,
  },
  decorators: [withDarkTheme],
};

export const ZeroUnreadLight: Story = {
  args: {
    conversations: SampleConversationsWithZeroUnreadCount,
    unreadTotal: 0,
  },
  decorators: [withLightTheme],
};

export const ZeroUnreadDark: Story = {
  args: {
    conversations: SampleConversationsWithZeroUnreadCount,
    unreadTotal: 0,
  },
  decorators: [withDarkTheme],
};

export const AllUnreadLight: Story = {
  args: {
    conversations: SampleConversationsWithUnreadCount,
    unreadTotal: 11,
  },
  decorators: [withLightTheme],
};

export const AllUnreadDark: Story = {
  args: {
    conversations: SampleConversationsWithUnreadCount,
    unreadTotal: 11,
  },
  decorators: [withDarkTheme],
};

export const HighUnreadCountLight: Story = {
  args: {
    conversations: SampleConversationsWithHighUnreadCount,
    unreadTotal: 127,
  },
  decorators: [withLightTheme],
};

export const HighUnreadCountDark: Story = {
  args: {
    conversations: SampleConversationsWithHighUnreadCount,
    unreadTotal: 127,
  },
  decorators: [withDarkTheme],
};

export const MixedUnreadLight: Story = {
  decorators: [withLightTheme],
};

export const MixedUnreadDark: Story = {
  decorators: [withDarkTheme],
};

export const AllOnlineLight: Story = {
  args: {
    conversations: SampleConversationsWithAllOnline,
  },
  decorators: [withLightTheme],
};

export const AllOnlineDark: Story = {
  args: {
    conversations: SampleConversationsWithAllOnline,
  },
  decorators: [withDarkTheme],
};

export const AllOfflineLight: Story = {
  args: {
    conversations: SampleConversationsWithAllOffline,
  },
  decorators: [withLightTheme],
};

export const AllOfflineDark: Story = {
  args: {
    conversations: SampleConversationsWithAllOffline,
  },
  decorators: [withDarkTheme],
};

export const SomeOnlineLight: Story = {
  args: {
    conversations: SampleConversations,
  },
  decorators: [withLightTheme],
};

export const SomeOnlineDark: Story = {
  args: {
    conversations: SampleConversations,
  },
  decorators: [withDarkTheme],
};

export const SearchQueryPrepopulatedLight: Story = {
  args: { searchQuery: "Alice" },
  decorators: [withLightTheme],
};

export const SearchQueryPrepopulatedDark: Story = {
  args: {
    searchQuery: "Alice",
  },
  decorators: [withDarkTheme],
};

export const SearchNoResultsLight: Story = {
  args: {
    conversations: [],
    searchQuery: "zzz",
  },
  decorators: [withLightTheme],
};

export const SearchNoResultsDark: Story = {
  args: {
    conversations: [],
    searchQuery: "zzz",
  },
  decorators: [withDarkTheme],
};

export const SearchMatchesSomeLight: Story = {
  args: { searchQuery: "Bob" },
  decorators: [withLightTheme],
};

export const SearchMatchesSomeDark: Story = {
  args: {
    searchQuery: "Bob",
  },
  decorators: [withDarkTheme],
};

export const SingleConversationLight: Story = {
  args: {
    conversations: SampleConversations.slice(0, 1),
  },
  decorators: [withLightTheme],
};

export const SingleConversationDark: Story = {
  args: {
    conversations: SampleConversations.slice(0, 1),
  },
  decorators: [withDarkTheme],
};

export const ThreeConversationsLight: Story = {
  args: {
    conversations: SampleConversationsThreeConversations,
  },
  decorators: [withLightTheme],
};

export const ThreeConversationsDark: Story = {
  args: {
    conversations: SampleConversationsThreeConversations,
  },
  decorators: [withDarkTheme],
};

export const ManyConversationsLight: Story = {
  args: {
    conversations: SampleConversations,
  },
  decorators: [withLightTheme],
};

export const ManyConversationsDark: Story = {
  args: {
    conversations: SampleConversations,
  },
  decorators: [withDarkTheme],
};

export const LongLastMessageLight: Story = {
  args: {
    conversations: SampleConversationsLongLastMessage,
    unreadTotal: 1,
  },
  decorators: [withLightTheme],
};

export const LongLastMessageDark: Story = {
  args: {
    conversations: SampleConversationsLongLastMessage,
    unreadTotal: 1,
  },
  decorators: [withDarkTheme],
};

export const ShortLastMessageLight: Story = {
  args: {
    conversations: SampleConversationsShortLastMessage,
  },
  decorators: [withLightTheme],
};

export const ShortLastMessageDark: Story = {
  args: {
    conversations: SampleConversationsShortLastMessage,
  },
  decorators: [withDarkTheme],
};

export const EmojiInLastMessageLight: Story = {
  args: {
    conversations: SampleConversationsEmojis,
  },
  decorators: [withLightTheme],
};

export const EmojiInLastMessageDark: Story = {
  args: {
    conversations: SampleConversationsEmojis,
  },
  decorators: [withDarkTheme],
};

export const VeryOldTimestampLight: Story = {
  args: {
    conversations: SampleConversationsVeryOldTimestamp,
  },
  decorators: [withLightTheme],
};

export const VeryOldTimestampDark: Story = {
  args: {
    conversations: SampleConversationsVeryOldTimestamp,
  },
  decorators: [withDarkTheme],
};

export const JustNowLight: Story = {
  args: {
    conversations: SampleConversationsNow,
  },
  decorators: [withLightTheme],
};

export const JustNowDark: Story = {
  args: {
    conversations: SampleConversationsNow,
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Messages />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Messages />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Messages />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Messages />
    </View>
  ),
};

export const LongSenderNameLight: Story = {
  args: {
    conversations: SampleConversations.slice(-1),
  },
  decorators: [withLightTheme],
};

export const LongSenderNameDark: Story = {
  args: {
    conversations: SampleConversations.slice(-1),
  },
  decorators: [withDarkTheme],
};

export const SingleLetterInitialsLight: Story = {
  args: {
    conversations: SampleConversationsThreeConversations,
  },
  decorators: [withLightTheme],
};

export const SingleLetterInitialsDark: Story = {
  args: {
    conversations: SampleConversationsThreeConversations,
  },
  decorators: [withDarkTheme],
};

export const AllSameSenderLight: Story = {
  args: {
    conversations: SampleConversationsNow,
  },
  decorators: [withLightTheme],
};

export const AllSameSenderDark: Story = {
  args: {
    conversations: SampleConversationsNow,
  },
  decorators: [withDarkTheme],
};

export const UnreadTotalBadgeLight: Story = {
  args: { unreadTotal: 42 },
  decorators: [withLightTheme],
};

export const UnreadTotalBadgeDark: Story = {
  args: {
    unreadTotal: 42,
  },
  decorators: [withDarkTheme],
};

export const SearchWithUnreadTotalLight: Story = {
  args: {
    searchQuery: "alice",
    unreadTotal: 5,
  },
  decorators: [withLightTheme],
};

export const SearchWithUnreadTotalDark: Story = {
  args: {
    searchQuery: "alice",
    unreadTotal: 5,
  },
  decorators: [withDarkTheme],
};
