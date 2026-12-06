import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { RadioGroup } from "./RadioGroup";
import {
  LargeSampleRadioData,
  SamplePaymentRadioData,
  SampleRadioData,
  SampleShippingRadioData,
  SmallSampleRadioData,
} from "./SampleRadioData";

const meta = {
  title: "Form/RadioGroup",
  component: RadioGroup,
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    options: SampleRadioData,
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    options: SampleRadioData,
  },
  decorators: [withDarkTheme],
};

export const WithValueLight: Story = {
  args: {
    options: SampleRadioData,
    value: "2",
  },
  decorators: [withLightTheme],
};

export const WithValueDark: Story = {
  args: {
    options: SampleRadioData,
    value: "2",
  },
  decorators: [withDarkTheme],
};

export const VerticalLight: Story = {
  args: {
    options: SmallSampleRadioData,
    direction: "vertical",
  },
  decorators: [withLightTheme],
};

export const VerticalDark: Story = {
  args: {
    options: SmallSampleRadioData,
    direction: "vertical",
  },
  decorators: [withDarkTheme],
};

export const HorizontalLight: Story = {
  args: {
    options: SampleRadioData,
    direction: "horizontal",
  },
  decorators: [withLightTheme],
};

export const HorizontalDark: Story = {
  args: {
    options: SampleRadioData,
    direction: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallLight: Story = {
  args: {
    options: SampleRadioData,
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallDark: Story = {
  args: {
    options: SampleRadioData,
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumLight: Story = {
  args: {
    options: SampleRadioData,
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumDark: Story = {
  args: {
    options: SampleRadioData,
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeLight: Story = {
  args: {
    options: SmallSampleRadioData,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeDark: Story = {
  args: {
    options: SmallSampleRadioData,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SmallWithValueLight: Story = {
  args: {
    options: SmallSampleRadioData,
    size: "small",
    value: "1",
  },
  decorators: [withLightTheme],
};

export const SmallWithValueDark: Story = {
  args: {
    options: SmallSampleRadioData,
    size: "small",
    value: "1",
  },
  decorators: [withDarkTheme],
};

export const LargeWithValueLight: Story = {
  args: {
    options: SmallSampleRadioData,
    size: "large",
    value: "3",
  },
  decorators: [withLightTheme],
};

export const LargeWithValueDark: Story = {
  args: {
    options: SmallSampleRadioData,
    size: "large",
    value: "3",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    options: SmallSampleRadioData,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    options: SmallSampleRadioData,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithValueLight: Story = {
  args: {
    options: SmallSampleRadioData,
    value: "2",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledWithValueDark: Story = {
  args: {
    options: SmallSampleRadioData,
    value: "2",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const WithDisabledOptionLight: Story = {
  args: {
    options: LargeSampleRadioData,
  },
  decorators: [withLightTheme],
};

export const WithDisabledOptionDark: Story = {
  args: {
    options: LargeSampleRadioData,
  },
  decorators: [withDarkTheme],
};

export const MultipleDisabledOptionsLight: Story = {
  args: {
    options: LargeSampleRadioData,
  },
  decorators: [withLightTheme],
};

export const MultipleDisabledOptionsDark: Story = {
  args: {
    options: LargeSampleRadioData,
  },
  decorators: [withDarkTheme],
};

export const WithDescriptionsLight: Story = {
  args: {
    options: SmallSampleRadioData,
  },
  decorators: [withLightTheme],
};

export const WithDescriptionsDark: Story = {
  args: {
    options: SmallSampleRadioData,
  },
  decorators: [withDarkTheme],
};

export const LongDescriptionsLight: Story = {
  args: {
    options: SampleRadioData,
  },
  decorators: [withLightTheme],
};

export const LongDescriptionsDark: Story = {
  args: {
    options: SampleRadioData,
  },
  decorators: [withDarkTheme],
};

export const TwoOptionsLight: Story = {
  args: {
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
  },
  decorators: [withLightTheme],
};

export const TwoOptionsDark: Story = {
  args: {
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
  },
  decorators: [withDarkTheme],
};

export const FiveOptionsLight: Story = {
  args: {
    options: SampleRadioData.slice(0, 5),
  },
  decorators: [withLightTheme],
};

export const FiveOptionsDark: Story = {
  args: {
    options: SampleRadioData.slice(0, 5),
  },
  decorators: [withDarkTheme],
};

export const TenOptionsLight: Story = {
  args: {
    options: SampleRadioData,
  },
  decorators: [withLightTheme],
};

export const TenOptionsDark: Story = {
  args: {
    options: SampleRadioData,
  },
  decorators: [withDarkTheme],
};

export const LongLabelsLight: Story = {
  args: {
    options: SampleRadioData,
  },
  decorators: [withLightTheme],
};

export const LongLabelsDark: Story = {
  args: {
    options: SampleRadioData,
  },
  decorators: [withDarkTheme],
};

export const ShortLabelsLight: Story = {
  args: {
    options: [
      { value: "a", label: "A" },
      { value: "b", label: "B" },
      { value: "c", label: "C" },
    ],
  },
  decorators: [withLightTheme],
};

export const ShortLabelsDark: Story = {
  args: {
    options: [
      { value: "a", label: "A" },
      { value: "b", label: "B" },
      { value: "c", label: "C" },
    ],
  },
  decorators: [withDarkTheme],
};

export const YesNoMaybeLight: Story = {
  args: {
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
      { value: "maybe", label: "Maybe" },
    ],
  },
  decorators: [withLightTheme],
};

export const YesNoMaybeDark: Story = {
  args: {
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
      { value: "maybe", label: "Maybe" },
    ],
  },
  decorators: [withDarkTheme],
};

export const PaymentMethodsLight: Story = {
  args: {
    options: SamplePaymentRadioData,
  },
  decorators: [withLightTheme],
};

export const PaymentMethodsDark: Story = {
  args: {
    options: SamplePaymentRadioData,
  },
  decorators: [withDarkTheme],
};

export const ShippingOptionsLight: Story = {
  args: {
    options: SampleShippingRadioData,
    value: "standard",
  },
  decorators: [withLightTheme],
};

export const ShippingOptionsDark: Story = {
  args: {
    options: SampleShippingRadioData,
    value: "standard",
  },
  decorators: [withDarkTheme],
};

export const HorizontalSmallLight: Story = {
  args: {
    options: SampleRadioData,
    direction: "horizontal",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const HorizontalSmallDark: Story = {
  args: {
    options: SampleRadioData,
    direction: "horizontal",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const HorizontalLargeLight: Story = {
  args: {
    options: SampleRadioData,
    direction: "horizontal",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const HorizontalLargeDark: Story = {
  args: {
    options: SampleRadioData,
    direction: "horizontal",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const VerticalSmallLight: Story = {
  args: {
    options: SampleRadioData,
    direction: "vertical",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const VerticalSmallDark: Story = {
  args: {
    options: SampleRadioData,
    direction: "vertical",
    size: "small",
  },
  decorators: [withDarkTheme],
};
