import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import {
  SampleData,
  SampleDataCurrentDeviceOnly,
  SampleDataRevokingSession,
  SampleInsecureData,
  SampleLongDeviceName,
  SampleLongDeviceNameAndLocation,
  SampleOldSessions,
  SampleSecurityStrongPassword,
  SampleTwoSessions,
} from "./SampleSecurityData";
import { Security } from "./Security";

const meta = {
  title: "Screens/Security",
  component: Security,
} satisfies Meta<typeof Security>;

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

export const PasswordChangeSuccessLight: Story = {
  args: { passwordSuccess: true },
  decorators: [withLightTheme],
};

export const PasswordChangeSuccessDark: Story = {
  args: {
    passwordSuccess: true,
  },
  decorators: [withDarkTheme],
};

export const PasswordChangeErrorLight: Story = {
  args: { passwordError: "Current password is incorrect. Please try again." },
  decorators: [withLightTheme],
};

export const PasswordChangeErrorDark: Story = {
  args: {
    passwordError: "Current password is incorrect. Please try again.",
  },
  decorators: [withDarkTheme],
};

export const SavingPasswordLight: Story = {
  args: { isSavingPassword: true },
  decorators: [withLightTheme],
};

export const SavingPasswordDark: Story = {
  args: {
    isSavingPassword: true,
  },
  decorators: [withDarkTheme],
};

export const TwoFactorDisabledLight: Story = {
  args: { twoFactorEnabled: false, twoFactorMethod: null },
  decorators: [withLightTheme],
};

export const TwoFactorDisabledDark: Story = {
  args: {
    twoFactorEnabled: false,
    twoFactorMethod: null,
  },
  decorators: [withDarkTheme],
};

export const TwoFactorAppLight: Story = {
  args: { twoFactorEnabled: true, twoFactorMethod: "app" },
  decorators: [withLightTheme],
};

export const TwoFactorAppDark: Story = {
  args: {
    twoFactorEnabled: true,
    twoFactorMethod: "app",
  },
  decorators: [withDarkTheme],
};

export const TwoFactorSmsLight: Story = {
  args: { twoFactorEnabled: true, twoFactorMethod: "sms" },
  decorators: [withLightTheme],
};

export const TwoFactorSmsDark: Story = {
  args: {
    twoFactorEnabled: true,
    twoFactorMethod: "sms",
  },
  decorators: [withDarkTheme],
};

export const TwoFactorEmailLight: Story = {
  args: { twoFactorEnabled: true, twoFactorMethod: "email" },
  decorators: [withLightTheme],
};

export const TwoFactorEmailDark: Story = {
  args: {
    twoFactorEnabled: true,
    twoFactorMethod: "email",
  },
  decorators: [withDarkTheme],
};

export const TogglingTwoFactorLight: Story = {
  args: { twoFactorEnabled: false, isTogglingTwoFactor: true },
  decorators: [withLightTheme],
};

export const TogglingTwoFactorDark: Story = {
  args: {
    twoFactorEnabled: false,
    isTogglingTwoFactor: true,
  },
  decorators: [withDarkTheme],
};

export const TwoFactorEnabledNoMethodLight: Story = {
  args: { twoFactorEnabled: true, twoFactorMethod: null },
  decorators: [withLightTheme],
};

export const TwoFactorEnabledNoMethodDark: Story = {
  args: {
    twoFactorEnabled: true,
    twoFactorMethod: null,
  },
  decorators: [withDarkTheme],
};

export const SingleSessionLight: Story = {
  args: {
    sessions: [
      {
        id: "1",
        device: "iPhone 15 Pro",
        location: "London, UK",
        lastSeen: "Active now",
        isCurrent: true,
      },
    ],
  },
  decorators: [withLightTheme],
};

export const SingleSessionDark: Story = {
  args: {
    sessions: [
      {
        id: "1",
        device: "iPhone 15 Pro",
        location: "London, UK",
        lastSeen: "Active now",
        isCurrent: true,
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const TwoSessionsLight: Story = {
  args: {
    sessions: SampleTwoSessions,
  },
  decorators: [withLightTheme],
};

export const TwoSessionsDark: Story = {
  args: {
    sessions: SampleTwoSessions,
  },
  decorators: [withDarkTheme],
};

export const ManySessionsLight: Story = {
  args: {
    sessions: SampleData,
  },
  decorators: [withLightTheme],
};

export const ManySessionsDark: Story = {
  args: {
    sessions: SampleData,
  },
  decorators: [withDarkTheme],
};

export const CurrentDeviceOnlyLight: Story = {
  args: {
    sessions: SampleDataCurrentDeviceOnly,
  },
  decorators: [withLightTheme],
};

export const CurrentDeviceOnlyDark: Story = {
  args: {
    sessions: SampleDataCurrentDeviceOnly,
  },
  decorators: [withDarkTheme],
};

export const RevokingSessionLight: Story = {
  args: {
    sessions: SampleDataRevokingSession,
    isRevokingSession: "2",
  },
  decorators: [withLightTheme],
};

export const RevokingSessionDark: Story = {
  args: {
    sessions: SampleDataRevokingSession,
    isRevokingSession: "2",
  },
  decorators: [withDarkTheme],
};

export const SessionsErrorLight: Story = {
  args: {
    sessionsError: "Unable to load active sessions. Please try again later.",
  },
  decorators: [withLightTheme],
};

export const SessionsErrorDark: Story = {
  args: {
    sessionsError: "Unable to load active sessions. Please try again later.",
  },
  decorators: [withDarkTheme],
};

export const EmptyFormLight: Story = {
  decorators: [withLightTheme],
};

export const EmptyFormDark: Story = {
  decorators: [withDarkTheme],
};

export const FormWithErrorLight: Story = {
  args: {
    passwordError:
      "Your new password must be at least 8 characters long and include a number.",
  },
  decorators: [withLightTheme],
};

export const FormWithErrorDark: Story = {
  args: {
    passwordError:
      "Your new password must be at least 8 characters long and include a number.",
  },
  decorators: [withDarkTheme],
};

export const MismatchedPasswordsLight: Story = {
  args: {
    passwordError: "New passwords do not match.",
  },
  decorators: [withLightTheme],
};

export const MismatchedPasswordsDark: Story = {
  args: {
    passwordError: "New passwords do not match.",
  },
  decorators: [withDarkTheme],
};

export const StrongPasswordFeedbackLight: Story = {
  args: {
    passwordSuccess: true,
    twoFactorEnabled: true,
    twoFactorMethod: "app",
  },
  decorators: [withLightTheme],
};

export const StrongPasswordFeedbackDark: Story = {
  args: {
    passwordSuccess: true,
    twoFactorEnabled: true,
    twoFactorMethod: "app",
  },
  decorators: [withDarkTheme],
};

export const FullySecureLight: Story = {
  args: {
    twoFactorEnabled: true,
    twoFactorMethod: "app",
    sessions: SampleSecurityStrongPassword,
  },
  decorators: [withLightTheme],
};

export const FullySecureDark: Story = {
  args: {
    twoFactorEnabled: true,
    twoFactorMethod: "app",
    sessions: SampleSecurityStrongPassword,
  },
  decorators: [withDarkTheme],
};

export const MinimalSecurityLight: Story = {
  args: {
    twoFactorEnabled: false,
    twoFactorMethod: null,
    sessions: SampleInsecureData,
  },
  decorators: [withLightTheme],
};

export const MinimalSecurityDark: Story = {
  args: {
    twoFactorEnabled: false,
    twoFactorMethod: null,
    sessions: SampleInsecureData,
  },
  decorators: [withDarkTheme],
};

export const AllAlertsVisibleLight: Story = {
  args: {
    passwordError: "Incorrect current password.",
    sessionsError: "Failed to load sessions.",
    twoFactorEnabled: false,
  },
  decorators: [withLightTheme],
};

export const AllAlertsVisibleDark: Story = {
  args: {
    passwordError: "Incorrect current password.",
    sessionsError: "Failed to load sessions.",
    twoFactorEnabled: false,
  },
  decorators: [withDarkTheme],
};

export const BothSuccessAndSavingLight: Story = {
  args: {
    passwordSuccess: true,
    twoFactorEnabled: true,
    twoFactorMethod: "sms",
    isTogglingTwoFactor: false,
  },
  decorators: [withLightTheme],
};

export const BothSuccessAndSavingDark: Story = {
  args: {
    passwordSuccess: true,
    twoFactorEnabled: true,
    twoFactorMethod: "sms",
    isTogglingTwoFactor: false,
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Security />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Security />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Security />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Security />
    </View>
  ),
};

export const LongDeviceNameLight: Story = {
  args: {
    sessions: SampleData.slice(0, 2),
  },
  decorators: [withLightTheme],
};

export const LongDeviceNameDark: Story = {
  args: {
    sessions: SampleData.slice(0, 2),
  },
  decorators: [withDarkTheme],
};

export const LongLocationNameLight: Story = {
  args: {
    sessions: SampleLongDeviceName,
  },
  decorators: [withLightTheme],
};

export const LongLocationNameDark: Story = {
  args: {
    sessions: SampleLongDeviceName,
  },
  decorators: [withDarkTheme],
};

export const VeryOldSessionLight: Story = {
  args: {
    sessions: SampleOldSessions,
  },
  decorators: [withLightTheme],
};

export const VeryOldSessionDark: Story = {
  args: {
    sessions: SampleOldSessions,
  },
  decorators: [withDarkTheme],
};

export const AllSessionsRevokableLight: Story = {
  args: {
    sessions: SampleLongDeviceNameAndLocation,
  },
  decorators: [withLightTheme],
};

export const AllSessionsRevokableDark: Story = {
  args: {
    sessions: SampleLongDeviceNameAndLocation,
  },
  decorators: [withDarkTheme],
};
