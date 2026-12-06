import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Badge } from "./Badge";

const meta = {
  title: "Badge",
  component: Badge,
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const PrimaryVerticalLight: Story = {
  args: {
    label: "Primary",
    variant: "primary",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const PrimaryVerticalDark: Story = {
  args: {
    label: "Primary",
    variant: "primary",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const PrimaryHorizontalLight: Story = {
  args: {
    label: "Primary",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const PrimaryHorizontalDark: Story = {
  args: {
    label: "Primary",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SecondaryVerticalLight: Story = {
  args: {
    label: "Secondary",
    variant: "secondary",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SecondaryVerticalDark: Story = {
  args: {
    label: "Secondary",
    variant: "secondary",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SecondaryHorizontalLight: Story = {
  args: {
    label: "Secondary",
    variant: "secondary",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SecondaryHorizontalDark: Story = {
  args: {
    label: "Secondary",
    variant: "secondary",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SuccessVerticalLight: Story = {
  args: {
    label: "Success",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SuccessVerticalDark: Story = {
  args: {
    label: "Success",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SuccessHorizontalLight: Story = {
  args: {
    label: "Success",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SuccessHorizontalDark: Story = {
  args: {
    label: "Success",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const WarningVerticalLight: Story = {
  args: {
    label: "Warning",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const WarningVerticalDark: Story = {
  args: {
    label: "Warning",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const WarningHorizontalLight: Story = {
  args: {
    label: "Warning",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const WarningHorizontalDark: Story = {
  args: {
    label: "Warning",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ErrorVerticalLight: Story = {
  args: {
    label: "Error",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ErrorVerticalDark: Story = {
  args: {
    label: "Error",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ErrorHorizontalLight: Story = {
  args: {
    label: "Error",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ErrorHorizontalDark: Story = {
  args: {
    label: "Error",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const InfoVerticalLight: Story = {
  args: {
    label: "Info",
    variant: "info",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const InfoVerticalDark: Story = {
  args: {
    label: "Info",
    variant: "info",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const InfoHorizontalLight: Story = {
  args: {
    label: "Info",
    variant: "info",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const InfoHorizontalDark: Story = {
  args: {
    label: "Info",
    variant: "info",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallPrimaryLight: Story = {
  args: {
    label: "Small",
    size: "small",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SmallPrimaryDark: Story = {
  args: {
    label: "Small",
    size: "small",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallPrimaryVerticalLight: Story = {
  args: {
    label: "Small",
    size: "small",
    variant: "primary",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SmallPrimaryVerticalDark: Story = {
  args: {
    label: "Small",
    size: "small",
    variant: "primary",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MediumSecondaryLight: Story = {
  args: {
    label: "Medium",
    size: "medium",
    variant: "secondary",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const MediumSecondaryDark: Story = {
  args: {
    label: "Medium",
    size: "medium",
    variant: "secondary",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const MediumSecondaryVerticalLight: Story = {
  args: {
    label: "Medium",
    size: "medium",
    variant: "secondary",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MediumSecondaryVerticalDark: Story = {
  args: {
    label: "Medium",
    size: "medium",
    variant: "secondary",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeSuccessLight: Story = {
  args: {
    label: "Large",
    size: "large",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeSuccessDark: Story = {
  args: {
    label: "Large",
    size: "large",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeSuccessVerticalLight: Story = {
  args: {
    label: "Large",
    size: "large",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeSuccessVerticalDark: Story = {
  args: {
    label: "Large",
    size: "large",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LongLabelHorizontalLight: Story = {
  args: {
    label: "Very Long Badge Label",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LongLabelHorizontalDark: Story = {
  args: {
    label: "Very Long Badge Label",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongLabelVerticalLight: Story = {
  args: {
    label: "Very Long Badge Label",
    variant: "primary",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LongLabelVerticalDark: Story = {
  args: {
    label: "Very Long Badge Label",
    variant: "primary",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelLight: Story = {
  args: {
    label: "New",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ShortLabelDark: Story = {
  args: {
    label: "New",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelVerticalLight: Story = {
  args: {
    label: "New",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ShortLabelVerticalDark: Story = {
  args: {
    label: "New",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NumberLabelLight: Story = {
  args: {
    label: "99+",
    variant: "error",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const NumberLabelDark: Story = {
  args: {
    label: "99+",
    variant: "error",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const NumberLabelVerticalLight: Story = {
  args: {
    label: "99+",
    variant: "error",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const NumberLabelVerticalDark: Story = {
  args: {
    label: "99+",
    variant: "error",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SingleCharacterLight: Story = {
  args: {
    label: "5",
    variant: "info",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SingleCharacterDark: Story = {
  args: {
    label: "5",
    variant: "info",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeWarningHorizontalLight: Story = {
  args: {
    label: "Warning",
    variant: "warning",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeWarningHorizontalDark: Story = {
  args: {
    label: "Warning",
    variant: "warning",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeErrorHorizontalLight: Story = {
  args: {
    label: "Error",
    variant: "error",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeErrorHorizontalDark: Story = {
  args: {
    label: "Error",
    variant: "error",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeInfoHorizontalLight: Story = {
  args: {
    label: "Info",
    variant: "info",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeInfoHorizontalDark: Story = {
  args: {
    label: "Info",
    variant: "info",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};
