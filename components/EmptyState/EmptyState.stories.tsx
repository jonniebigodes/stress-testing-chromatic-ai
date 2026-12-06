import { withDarkTheme, withLightTheme } from '@/.rnstorybook/theme-decorators';
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from 'storybook/test';
import { EmptyState } from "./EmptyState";

const meta = {
  title: "EmptyState",
  component: EmptyState,
  args: {
    onAction: fn(),
  }
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    title: "Nothing here yet",
    description: "Your content will appear here once added.",
    variant: "default",
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    title: "Nothing here yet",
    description: "Your content will appear here once added.",
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const SearchVariantLight: Story = {
  args: {
    title: "No results found",
    description: "Try adjusting your search terms or filters.",
    variant: "search",
  },
  decorators: [withLightTheme],
};

export const SearchVariantDark: Story = {
  args: {
    title: "No results found",
    description: "Try adjusting your search terms or filters.",
    variant: "search",
  },
  decorators: [withDarkTheme],
};

export const ErrorVariantLight: Story = {
  args: {
    title: "Something went wrong",
    description: "An error occurred while loading your data.",
    variant: "error",
  },
  decorators: [withLightTheme],
};

export const ErrorVariantDark: Story = {
  args: {
    title: "Something went wrong",
    description: "An error occurred while loading your data.",
    variant: "error",
  },
  decorators: [withDarkTheme],
};

export const OfflineVariantLight: Story = {
  args: {
    title: "No connection",
    description: "Please check your internet connection and try again.",
    variant: "offline",
  },
  decorators: [withLightTheme],
};

export const OfflineVariantDark: Story = {
  args: {
    title: "No connection",
    description: "Please check your internet connection and try again.",
    variant: "offline",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  args: {
    title: "Nothing here yet",
    description: "Your items will appear here.",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  args: {
    title: "Nothing here yet",
    description: "Your items will appear here.",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumSizeLight: Story = {
  args: {
    title: "Nothing here yet",
    description: "Your items will appear here.",
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumSizeDark: Story = {
  args: {
    title: "Nothing here yet",
    description: "Your items will appear here.",
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  args: {
    title: "Nothing here yet",
    description: "Your items will appear here.",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  args: {
    title: "Nothing here yet",
    description: "Your items will appear here.",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const WithActionLight: Story = {
  args: {
    title: "No items yet",
    description: "Start by adding your first item.",
    actionLabel: "Add Item",
  },
  decorators: [withLightTheme],
};

export const WithActionDark: Story = {
  args: {
    title: "No items yet",
    description: "Start by adding your first item.",
    actionLabel: "Add Item",
  },
  decorators: [withDarkTheme],
};

export const WithActionSearchLight: Story = {
  args: {
    title: "No results found",
    description: "We couldn't find anything matching your search.",
    variant: "search",
    actionLabel: "Clear Search",
  },
  decorators: [withLightTheme],
};

export const WithActionSearchDark: Story = {
  args: {
    title: "No results found",
    description: "We couldn't find anything matching your search.",
    variant: "search",
    actionLabel: "Clear Search",
  },
  decorators: [withDarkTheme],
};

export const WithActionErrorLight: Story = {
  args: {
    title: "Failed to load",
    description: "Something went wrong on our end.",
    variant: "error",
    actionLabel: "Try Again",
  },
  decorators: [withLightTheme],
};

export const WithActionErrorDark: Story = {
  args: {
    title: "Failed to load",
    description: "Something went wrong on our end.",
    variant: "error",
    actionLabel: "Try Again",
  },
  decorators: [withDarkTheme],
};

export const WithActionOfflineLight: Story = {
  args: {
    title: "You're offline",
    description: "Connect to the internet to continue.",
    variant: "offline",
    actionLabel: "Retry",
  },
  decorators: [withLightTheme],
};

export const WithActionOfflineDark: Story = {
  args: {
    title: "You're offline",
    description: "Connect to the internet to continue.",
    variant: "offline",
    actionLabel: "Retry",
  },
  decorators: [withDarkTheme],
};

export const SmallWithActionLight: Story = {
  args: {
    title: "No items",
    actionLabel: "Add",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallWithActionDark: Story = {
  args: {
    title: "No items",
    actionLabel: "Add",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const LargeWithActionLight: Story = {
  args: {
    title: "Your inbox is empty",
    description: "Messages you receive will show up here.",
    actionLabel: "Compose Message",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeWithActionDark: Story = {
  args: {
    title: "Your inbox is empty",
    description: "Messages you receive will show up here.",
    actionLabel: "Compose Message",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const CustomIconEmojiLight: Story = {
  args: {
    title: "No favorites",
    description: "Tap the heart icon to save your favorites.",
    icon: "❤️",
  },
  decorators: [withLightTheme],
};

export const CustomIconEmojiDark: Story = {
  args: {
    title: "No favorites",
    description: "Tap the heart icon to save your favorites.",
    icon: "❤️",
  },
  decorators: [withDarkTheme],
};

export const CustomIconCartLight: Story = {
  args: {
    title: "Your cart is empty",
    description: "Add products to get started.",
    icon: "🛒",
  },
  decorators: [withLightTheme],
};

export const CustomIconCartDark: Story = {
  args: {
    title: "Your cart is empty",
    description: "Add products to get started.",
    icon: "🛒",
  },
  decorators: [withDarkTheme],
};

export const CustomIconRocketLight: Story = {
  args: {
    title: "Get started",
    description: "Complete your profile to launch your experience.",
    icon: "🚀",
    actionLabel: "Complete Profile",
  },
  decorators: [withLightTheme],
};

export const CustomIconRocketDark: Story = {
  args: {
    title: "Get started",
    description: "Complete your profile to launch your experience.",
    icon: "🚀",
    actionLabel: "Complete Profile",
  },
  decorators: [withDarkTheme],
};

export const TitleOnlyLight: Story = {
  args: {
    title: "No results",
  },
  decorators: [withLightTheme],
};

export const TitleOnlyDark: Story = {
  args: {
    title: "No results",
  },
  decorators: [withDarkTheme],
};

export const TitleAndDescriptionLight: Story = {
  args: {
    title: "No messages",
    description: "You have no messages in your inbox.",
  },
  decorators: [withLightTheme],
};

export const TitleAndDescriptionDark: Story = {
  args: {
    title: "No messages",
    description: "You have no messages in your inbox.",
  },
  decorators: [withDarkTheme],
};

export const LongTitleLight: Story = {
  args: {
    title: "We couldn't find any matching results for your search",
    description: "Try different keywords.",
    variant: "search",
  },
  decorators: [withLightTheme],
};

export const LongTitleDark: Story = {
  args: {
    title: "We couldn't find any matching results for your search",
    description: "Try different keywords.",
    variant: "search",
  },
  decorators: [withDarkTheme],
};

export const LongDescriptionLight: Story = {
  args: {
    title: "Nothing yet",
    description:
      "Once you start adding content to your workspace, it will appear here. You can add new items using the button in the top right corner of the screen.",
  },
  decorators: [withLightTheme],
};

export const LongDescriptionDark: Story = {
  args: {
    title: "Nothing yet",
    description:
      "Once you start adding content to your workspace, it will appear here. You can add new items using the button in the top right corner of the screen.",
  },
  decorators: [withDarkTheme],
};

export const NoIconCustomEmptyLight: Story = {
  args: {
    title: "All caught up!",
    description: "You have no pending notifications.",
    icon: "",
  },
  decorators: [withLightTheme],
};

export const NoIconCustomEmptyDark: Story = {
  args: {
    title: "All caught up!",
    description: "You have no pending notifications.",
    icon: "",
  },
  decorators: [withDarkTheme],
};

export const OfflineSmallWithActionLight: Story = {
  args: {
    title: "No connection",
    description: "Check your network settings.",
    variant: "offline",
    size: "small",
    actionLabel: "Retry",
  },
  decorators: [withLightTheme],
};

export const OfflineSmallWithActionDark: Story = {
  args: {
    title: "No connection",
    description: "Check your network settings.",
    variant: "offline",
    size: "small",
    actionLabel: "Retry",
  },
  decorators: [withDarkTheme],
};

export const TitleOnlySmallLight: Story = {
  args: {
    title: "Nothing here",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const TitleOnlySmallDark: Story = {
  args: {
    title: "Nothing here",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const SearchSmallNoActionLight: Story = {
  args: {
    title: "No results",
    variant: "search",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SearchSmallNoActionDark: Story = {
  args: {
    title: "No results",
    variant: "search",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const ErrorLargeWithActionLight: Story = {
  args: {
    title: "Loading failed",
    description: "We hit an unexpected error.",
    variant: "error",
    size: "large",
    actionLabel: "Reload",
  },
  decorators: [withLightTheme],
};

export const ErrorLargeWithActionDark: Story = {
  args: {
    title: "Loading failed",
    description: "We hit an unexpected error.",
    variant: "error",
    size: "large",
    actionLabel: "Reload",
  },
  decorators: [withDarkTheme],
};

export const DefaultMediumFullContentLight: Story = {
  args: {
    title: "Welcome to your workspace",
    description: "Add your first project to get started collaborating with your team.",
    actionLabel: "Create Project",
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const DefaultMediumFullContentDark: Story = {
  args: {
    title: "Welcome to your workspace",
    description: "Add your first project to get started collaborating with your team.",
    actionLabel: "Create Project",
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const OfflineLargeNoActionLight: Story = {
  args: {
    title: "No connection",
    description: "Check your network settings.",
    variant: "offline",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const OfflineLargeNoActionDark: Story = {
  args: {
    title: "No connection",
    description: "Check your network settings.",
    variant: "offline",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SearchLargeWithActionLight: Story = {
  args: {
    title: "No results found",
    description: "Try different keywords or clear your filters.",
    variant: "search",
    size: "large",
    actionLabel: "Clear Filters",
  },
  decorators: [withLightTheme],
};

export const SearchLargeWithActionDark: Story = {
  args: {
    title: "No results found",
    description: "Try different keywords or clear your filters.",
    variant: "search",
    size: "large",
    actionLabel: "Clear Filters",
  },
  decorators: [withDarkTheme],
};

export const ErrorMediumWithActionLight: Story = {
  args: {
    title: "Something went wrong",
    variant: "error",
    size: "medium",
    actionLabel: "Try Again",
  },
  decorators: [withLightTheme],
};

export const ErrorMediumWithActionDark: Story = {
  args: {
    title: "Something went wrong",
    variant: "error",
    size: "medium",
    actionLabel: "Try Again",
  },
  decorators: [withDarkTheme],
};
