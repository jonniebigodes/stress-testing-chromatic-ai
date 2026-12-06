import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { Error } from "./Error";

const meta = {
  title: "Screens/Error",
  component: Error,
  args: {
    onRetry: fn(),
    onGoHome: fn(),
    onContactSupport: fn(),
  },
} satisfies Meta<typeof Error>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const GenericErrorLight: Story = {
  args: { variant: "generic" },
  decorators: [withLightTheme],
};

export const GenericErrorDark: Story = {
  args: {
    variant: "generic",
  },
  decorators: [withDarkTheme],
};

export const NetworkErrorLight: Story = {
  args: { variant: "network" },
  decorators: [withLightTheme],
};

export const NetworkErrorDark: Story = {
  args: {
    variant: "network",
  },
  decorators: [withDarkTheme],
};

export const ServerErrorLight: Story = {
  args: { variant: "server" },
  decorators: [withLightTheme],
};

export const ServerErrorDark: Story = {
  args: {
    variant: "server",
  },
  decorators: [withDarkTheme],
};

export const PermissionErrorLight: Story = {
  args: { variant: "permission" },
  decorators: [withLightTheme],
};

export const PermissionErrorDark: Story = {
  args: {
    variant: "permission",
  },
  decorators: [withDarkTheme],
};

export const TimeoutErrorLight: Story = {
  args: { variant: "timeout" },
  decorators: [withLightTheme],
};

export const TimeoutErrorDark: Story = {
  args: {
    variant: "timeout",
  },
  decorators: [withDarkTheme],
};

export const CustomTitleLight: Story = {
  args: {
    title: "Oops! That didn't work.",
  },
  decorators: [withLightTheme],
};

export const CustomTitleDark: Story = {
  args: {
    title: "Oops! That didn't work.",
  },
  decorators: [withDarkTheme],
};

export const LongTitleLight: Story = {
  args: {
    title: "We encountered an unexpected error while processing your request",
  },
  decorators: [withLightTheme],
};

export const LongTitleDark: Story = {
  args: {
    title: "We encountered an unexpected error while processing your request",
  },
  decorators: [withDarkTheme],
};

export const LongMessageLight: Story = {
  args: {
    message:
      "We're sorry, but something went wrong on our end. Our team has been notified and is working to fix the issue. Please try again in a few minutes.",
  },
  decorators: [withLightTheme],
};

export const LongMessageDark: Story = {
  args: {
    message:
      "We're sorry, but something went wrong on our end. Our team has been notified and is working to fix the issue. Please try again in a few minutes.",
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

export const WithErrorCodeLight: Story = {
  args: {
    errorCode: "500",
  },
  decorators: [withLightTheme],
};

export const WithErrorCodeDark: Story = {
  args: {
    errorCode: "500",
  },
  decorators: [withDarkTheme],
};

export const LongErrorCodeLight: Story = {
  args: {
    errorCode: "ECONNREFUSED_UPSTREAM_TIMEOUT",
  },
  decorators: [withLightTheme],
};

export const LongErrorCodeDark: Story = {
  args: {
    errorCode: "ECONNREFUSED_UPSTREAM_TIMEOUT",
  },
  decorators: [withDarkTheme],
};

export const NoErrorCodeLight: Story = {
  decorators: [withLightTheme],
};

export const NoErrorCodeDark: Story = {
  decorators: [withDarkTheme],
};

export const WithErrorDetailLight: Story = {
  args: {
    variant: "server",
    errorDetail:
      "TypeError: Cannot read property 'data' of undefined\n  at fetchUser (api.ts:42)\n  at async UserScreen (UserScreen.tsx:15)",
  },
  decorators: [withLightTheme],
};

export const WithErrorDetailDark: Story = {
  args: {
    variant: "server",
    errorDetail:
      "TypeError: Cannot read property 'data' of undefined\n  at fetchUser (api.ts:42)\n  at async UserScreen (UserScreen.tsx:15)",
  },
  decorators: [withDarkTheme],
};

export const LongErrorDetailLight: Story = {
  args: {
    variant: "network",
    errorDetail:
      "Error: Network request failed\nURL: https://api.example.com/users\nStatus: 503\nResponse: Service Unavailable\nRetry-After: 30",
  },
  decorators: [withLightTheme],
};

export const LongErrorDetailDark: Story = {
  args: {
    variant: "network",
    errorDetail:
      "Error: Network request failed\nURL: https://api.example.com/users\nStatus: 503\nResponse: Service Unavailable\nRetry-After: 30",
  },
  decorators: [withDarkTheme],
};

export const NoErrorDetailLight: Story = {
  args: { variant: "generic" },
  decorators: [withLightTheme],
};

export const NoErrorDetailDark: Story = {
  args: {
    variant: "generic",
  },
  decorators: [withDarkTheme],
};

export const CanRetryLight: Story = {
  args: { canRetry: true, variant: "network" },
  decorators: [withLightTheme],
};

export const CanRetryDark: Story = {
  args: {
    canRetry: true,
    variant: "network",
  },
  decorators: [withDarkTheme],
};

export const CannotRetryLight: Story = {
  args: { canRetry: false, variant: "permission" },
  decorators: [withLightTheme],
};

export const CannotRetryDark: Story = {
  args: {
    canRetry: false,
    variant: "permission",
  },
  decorators: [withDarkTheme],
};

export const RetryingLight: Story = {
  args: { isRetrying: true, canRetry: true, variant: "server" },
  decorators: [withLightTheme],
};

export const RetryingDark: Story = {
  args: {
    isRetrying: true,
    canRetry: true,
    variant: "server",
  },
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
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Error {...args} />
    </View>
  ),
  args: { variant: "generic" },
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  args: {
    variant: "generic",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Error {...args} />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: (args) => (
    <View style={{ width: 600, flex: 1 }}>
      <Error {...args} />
    </View>
  ),
  args: { variant: "generic" },
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  args: {
    variant: "generic",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 600, flex: 1 }}>
      <Error {...args} />
    </View>
  ),
};

export const OverflowContentLight: Story = {
  render: (args) => (
    <Error
      {...args}
      errorDetail={"Very long technical detail line...\n".repeat(20)}
    />
  ),
  args: { variant: "server", errorCode: "VERY_LONG_CODE_12345" },
  decorators: [withLightTheme],
};

export const OverflowContentDark: Story = {
  args: {
    variant: "server",
    errorCode: "VERY_LONG_CODE_12345",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Error
      {...args}
      errorDetail={"Very long technical detail line...\n".repeat(20)}
    />
  ),
};

export const NetworkErrorRetryingLight: Story = {
  args: { variant: "network", isRetrying: true, canRetry: true },
  decorators: [withLightTheme],
};

export const NetworkErrorRetryingDark: Story = {
  args: {
    variant: "network",
    isRetrying: true,
    canRetry: true,
  },
  decorators: [withDarkTheme],
};

export const ServerErrorWithCodeLight: Story = {
  args: { variant: "server", errorCode: "503" },
  decorators: [withLightTheme],
};

export const ServerErrorWithCodeDark: Story = {
  args: {
    variant: "server",
    errorCode: "503",
  },
  decorators: [withDarkTheme],
};

export const PermissionErrorNoRetryLight: Story = {
  args: { variant: "permission", canRetry: false },
  decorators: [withLightTheme],
};

export const PermissionErrorNoRetryDark: Story = {
  args: {
    variant: "permission",
    canRetry: false,
  },
  decorators: [withDarkTheme],
};

export const AllFeaturesEnabledLight: Story = {
  args: {
    variant: "server",
    errorCode: "500",
    canRetry: true,
    isRetrying: false,
    errorDetail: "Stack trace here",
  },
  decorators: [withLightTheme],
};

export const AllFeaturesEnabledDark: Story = {
  args: {
    variant: "server",
    errorCode: "500",
    canRetry: true,
    isRetrying: false,
    errorDetail: "Stack trace here",
  },
  decorators: [withDarkTheme],
};

export const TimeoutWithRetryLight: Story = {
  args: {
    variant: "timeout",
    canRetry: true,
  },
  decorators: [withLightTheme],
};

export const TimeoutWithRetryDark: Story = {
  args: {
    variant: "timeout",
    canRetry: true,
  },
  decorators: [withDarkTheme],
};
