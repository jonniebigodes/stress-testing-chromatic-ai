import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { Settings } from "./Settings";

const meta = {
  title: "Screens/Settings",
  component: Settings,
  args: {
    onClearCache: fn(),
    onDeleteAccount: fn(),
    onNavigateBack: fn(),
    onToggle: fn(),
    onFontSizeChange: fn(),
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: true,
      darkModeEnabled: true,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
} satisfies Meta<typeof Settings>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const AllEnabledLight: Story = {
  decorators: [withLightTheme],
};

export const AllEnabledDark: Story = {
  decorators: [withDarkTheme],
};

export const AllDisabledLight: Story = {
  args: {
    settings: {
      notificationsEnabled: false,
      emailAlertsEnabled: false,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: false,
      analyticsEnabled: false,
      autoUpdateEnabled: false,
      fontSize: "small",
    },
  },
  decorators: [withLightTheme],
};

export const AllDisabledDark: Story = {
  args: {
    settings: {
      notificationsEnabled: false,
      emailAlertsEnabled: false,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: false,
      analyticsEnabled: false,
      autoUpdateEnabled: false,
      fontSize: "small",
    },
  },
  decorators: [withDarkTheme],
};

export const NotificationsOnLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: false,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const NotificationsOnDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: false,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};

export const NotificationsOffLight: Story = {
  args: {
    settings: {
      notificationsEnabled: false,
      emailAlertsEnabled: false,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const NotificationsOffDark: Story = {
  args: {
    settings: {
      notificationsEnabled: false,
      emailAlertsEnabled: false,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};

export const EmailAlertsOffLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: false,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const EmailAlertsOffDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: false,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};

export const MarketingOffLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const MarketingOffDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};

export const LocationEnabledLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const LocationEnabledDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};

export const LocationDisabledLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: false,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const LocationDisabledDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: false,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};

export const AnalyticsDisabledLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: false,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const AnalyticsDisabledDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: false,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};

export const DarkModeLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: true,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const DarkModeDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: true,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};

export const LightModeLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const LightModeDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};

export const FontSizeLargeLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "large",
    },
  },
  decorators: [withLightTheme],
};

export const FontSizeLargeDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "large",
    },
  },
  decorators: [withDarkTheme],
};

export const SavingLight: Story = {
  args: { isSaving: true },
  decorators: [withLightTheme],
};

export const SavingDark: Story = {
  args: {
    isSaving: true,
  },
  decorators: [withDarkTheme],
};

export const SaveSuccessLight: Story = {
  args: { saveSuccess: true },
  decorators: [withLightTheme],
};

export const SaveSuccessDark: Story = {
  args: {
    saveSuccess: true,
  },
  decorators: [withDarkTheme],
};

export const SaveErrorLight: Story = {
  args: {
    saveError: "Failed to save settings. Please try again.",
  },
  decorators: [withLightTheme],
};

export const SaveErrorDark: Story = {
  args: {
    saveError: "Failed to save settings. Please try again.",
  },
  decorators: [withDarkTheme],
};

export const ClearCachePromptLight: Story = {
  decorators: [withLightTheme],
};

export const ClearCachePromptDark: Story = {
  decorators: [withDarkTheme],
};

export const DeleteAccountPromptLight: Story = {
  decorators: [withLightTheme],
};

export const DeleteAccountPromptDark: Story = {
  decorators: [withDarkTheme],
};

export const WithAllCallbacksLight: Story = {
  decorators: [withLightTheme],
};

export const WithAllCallbacksDark: Story = {
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Settings />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Settings />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Settings />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Settings />
    </View>
  ),
};

export const ScrolledViewLight: Story = {
  decorators: [withLightTheme],
};

export const ScrolledViewDark: Story = {
  decorators: [withDarkTheme],
};

export const LongErrorMessageLight: Story = {
  args: {
    saveError:
      "We were unable to save your settings at this time. Our servers may be experiencing issues. Please wait a moment and try again. If the problem persists, please contact our support team.",
  },
  decorators: [withLightTheme],
};

export const LongErrorMessageDark: Story = {
  args: {
    saveError:
      "We were unable to save your settings at this time. Our servers may be experiencing issues. Please wait a moment and try again. If the problem persists, please contact our support team.",
  },
  decorators: [withDarkTheme],
};

export const SavingAndSuccessLight: Story = {
  args: { isSaving: true, saveSuccess: true },
  decorators: [withLightTheme],
};

export const SavingAndSuccessDark: Story = {
  args: {
    isSaving: true,
    saveSuccess: true,
  },
  decorators: [withDarkTheme],
};

export const NoCallbacksLight: Story = {
  decorators: [withLightTheme],
};

export const NoCallbacksDark: Story = {
  decorators: [withDarkTheme],
};

export const FontSizeSmallLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "small",
    },
  },
  decorators: [withLightTheme],
};

export const FontSizeSmallDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "small",
    },
  },
  decorators: [withDarkTheme],
};

export const FontSizeMediumLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const FontSizeMediumDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: true,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};

export const AutoUpdateDisabledLight: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: false,
      fontSize: "medium",
    },
  },
  decorators: [withLightTheme],
};

export const AutoUpdateDisabledDark: Story = {
  args: {
    settings: {
      notificationsEnabled: true,
      emailAlertsEnabled: true,
      marketingEnabled: false,
      darkModeEnabled: false,
      locationEnabled: true,
      analyticsEnabled: true,
      autoUpdateEnabled: false,
      fontSize: "medium",
    },
  },
  decorators: [withDarkTheme],
};
