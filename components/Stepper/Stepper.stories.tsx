import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import {
  SampleCheckoutSteps,
  SampleOnboardingSteps,
  SampleRegistrationSteps,
  SampleSteps,
  sampleStepsEight,
  sampleStepsFive,
  sampleStepsThree,
  sampleStepsTwo,
} from "./SampleStepperData";
import { Stepper } from "./Stepper";

const meta = {
  title: "Stepper",
  component: Stepper,
  args: {
    steps: sampleStepsThree,
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    activeStep: 0,
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    activeStep: 0,
  },
  decorators: [withDarkTheme],
};

export const SecondStepActiveLight: Story = {
  args: {
    activeStep: 1,
  },
  decorators: [withLightTheme],
};

export const SecondStepActiveDark: Story = {
  args: {
    activeStep: 1,
  },
  decorators: [withDarkTheme],
};

export const LastStepActiveLight: Story = {
  args: {
    activeStep: 2,
  },
  decorators: [withLightTheme],
};

export const LastStepActiveDark: Story = {
  args: {
    activeStep: 2,
  },
  decorators: [withDarkTheme],
};

export const AllCompletedLight: Story = {
  args: {
    activeStep: 3,
  },
  decorators: [withLightTheme],
};

export const AllCompletedDark: Story = {
  args: {
    activeStep: 3,
  },
  decorators: [withDarkTheme],
};

export const FirstStepOnlyLight: Story = {
  args: {
    activeStep: 0,
    showLabels: false,
  },
  decorators: [withLightTheme],
};

export const FirstStepOnlyDark: Story = {
  args: {
    activeStep: 0,
    showLabels: false,
  },
  decorators: [withDarkTheme],
};

export const DefaultVariantLight: Story = {
  args: {
    activeStep: 1,
    variant: "default",
  },
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    activeStep: 1,
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const FilledVariantLight: Story = {
  args: {
    activeStep: 1,
    variant: "filled",
  },
  decorators: [withLightTheme],
};

export const FilledVariantDark: Story = {
  args: {
    activeStep: 1,
    variant: "filled",
  },
  decorators: [withDarkTheme],
};

export const OutlinedVariantLight: Story = {
  args: {
    activeStep: 1,
    variant: "outlined",
  },
  decorators: [withLightTheme],
};

export const OutlinedVariantDark: Story = {
  args: {
    activeStep: 1,
    variant: "outlined",
  },
  decorators: [withDarkTheme],
};

export const FilledAllCompletedLight: Story = {
  args: {
    activeStep: 3,
    variant: "filled",
  },
  decorators: [withLightTheme],
};

export const FilledAllCompletedDark: Story = {
  args: {
    activeStep: 3,
    variant: "filled",
  },
  decorators: [withDarkTheme],
};

export const OutlinedAllCompletedLight: Story = {
  args: {
    activeStep: 3,
    variant: "outlined",
  },
  decorators: [withLightTheme],
};

export const OutlinedAllCompletedDark: Story = {
  args: {
    activeStep: 3,
    variant: "outlined",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  args: {
    activeStep: 1,
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  args: {
    activeStep: 1,
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumSizeLight: Story = {
  args: {
    activeStep: 1,
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumSizeDark: Story = {
  args: {
    activeStep: 1,
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  args: {
    activeStep: 1,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  args: {
    activeStep: 1,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SmallFilledLight: Story = {
  args: {
    activeStep: 1,
    size: "small",
    variant: "filled",
  },
  decorators: [withLightTheme],
};

export const SmallFilledDark: Story = {
  args: {
    activeStep: 1,
    size: "small",
    variant: "filled",
  },
  decorators: [withDarkTheme],
};

export const LargeOutlinedLight: Story = {
  args: {
    activeStep: 1,
    size: "large",
    variant: "outlined",
  },
  decorators: [withLightTheme],
};

export const LargeOutlinedDark: Story = {
  args: {
    activeStep: 1,
    size: "large",
    variant: "outlined",
  },
  decorators: [withDarkTheme],
};

export const VerticalDefaultLight: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const VerticalDefaultDark: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const VerticalFilledLight: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    variant: "filled",
  },
  decorators: [withLightTheme],
};

export const VerticalFilledDark: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    variant: "filled",
  },
  decorators: [withDarkTheme],
};

export const VerticalOutlinedLight: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    variant: "outlined",
  },
  decorators: [withLightTheme],
};

export const VerticalOutlinedDark: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    variant: "outlined",
  },
  decorators: [withDarkTheme],
};

export const VerticalSmallLight: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const VerticalSmallDark: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const VerticalLargeLight: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const VerticalLargeDark: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const VerticalAllCompletedLight: Story = {
  args: {
    activeStep: 3,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const VerticalAllCompletedDark: Story = {
  args: {
    activeStep: 3,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NoLabelsLight: Story = {
  args: {
    activeStep: 1,
    showLabels: false,
  },
  decorators: [withLightTheme],
};

export const NoLabelsDark: Story = {
  args: {
    activeStep: 1,
    showLabels: false,
  },
  decorators: [withDarkTheme],
};

export const NoConnectorsLight: Story = {
  args: {
    activeStep: 1,
    showConnectors: false,
  },
  decorators: [withLightTheme],
};

export const NoConnectorsDark: Story = {
  args: {
    activeStep: 1,
    showConnectors: false,
  },
  decorators: [withDarkTheme],
};

export const NoLabelsNoConnectorsLight: Story = {
  args: {
    activeStep: 1,
    showLabels: false,
    showConnectors: false,
  },
  decorators: [withLightTheme],
};

export const NoLabelsNoConnectorsDark: Story = {
  args: {
    activeStep: 1,
    showLabels: false,
    showConnectors: false,
  },
  decorators: [withDarkTheme],
};

export const VerticalNoConnectorsLight: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    showConnectors: false,
  },
  decorators: [withLightTheme],
};

export const VerticalNoConnectorsDark: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    showConnectors: false,
  },
  decorators: [withDarkTheme],
};

export const VerticalNoLabelsLight: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    showLabels: false,
  },
  decorators: [withLightTheme],
};

export const VerticalNoLabelsDark: Story = {
  args: {
    activeStep: 1,
    orientation: "vertical",
    showLabels: false,
  },
  decorators: [withDarkTheme],
};

export const WithDescriptionsLight: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 1,
  },
  decorators: [withLightTheme],
};

export const WithDescriptionsDark: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 1,
  },
  decorators: [withDarkTheme],
};

export const VerticalWithDescriptionsLight: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 1,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const VerticalWithDescriptionsDark: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 1,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const FilledWithDescriptionsLight: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 2,
    variant: "filled",
  },
  decorators: [withLightTheme],
};

export const FilledWithDescriptionsDark: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 2,
    variant: "filled",
  },
  decorators: [withDarkTheme],
};

export const OutlinedWithDescriptionsLight: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 2,
    variant: "outlined",
  },
  decorators: [withLightTheme],
};

export const OutlinedWithDescriptionsDark: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 2,
    variant: "outlined",
  },
  decorators: [withDarkTheme],
};

export const WithErrorStepLight: Story = {
  args: {
    steps: SampleSteps,
    activeStep: 1,
  },
  decorators: [withLightTheme],
};

export const WithErrorStepDark: Story = {
  args: {
    steps: SampleSteps,
    activeStep: 1,
  },
  decorators: [withDarkTheme],
};

export const MultipleErrorsLight: Story = {
  args: {
    steps: SampleSteps.filter((step) => step.error !== undefined),
    activeStep: 1,
  },
  decorators: [withLightTheme],
};

export const MultipleErrorsDark: Story = {
  args: {
    steps: SampleSteps.filter((step) => step.error !== undefined),
    activeStep: 1,
  },
  decorators: [withDarkTheme],
};

export const FilledWithErrorLight: Story = {
  args: {
    steps: SampleSteps,
    activeStep: 1,
    variant: "filled",
  },
  decorators: [withLightTheme],
};

export const FilledWithErrorDark: Story = {
  args: {
    steps: SampleSteps,
    activeStep: 1,
    variant: "filled",
  },
  decorators: [withDarkTheme],
};

export const VerticalWithErrorLight: Story = {
  args: {
    steps: SampleSteps,
    activeStep: 1,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const VerticalWithErrorDark: Story = {
  args: {
    steps: SampleSteps,
    activeStep: 1,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const WithDisabledStepLight: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 0,
  },
  decorators: [withLightTheme],
};

export const WithDisabledStepDark: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 0,
  },
  decorators: [withDarkTheme],
};

export const AllDisabledLight: Story = {
  args: {
    steps: SampleSteps.filter((step) => step.disabled !== undefined),
    activeStep: 0,
  },
  decorators: [withLightTheme],
};

export const AllDisabledDark: Story = {
  args: {
    steps: SampleSteps.filter((step) => step.disabled !== undefined),
    activeStep: 0,
  },
  decorators: [withDarkTheme],
};

export const MixedDisabledAndErrorLight: Story = {
  args: {
    steps: SampleSteps,
    activeStep: 1,
  },
  decorators: [withLightTheme],
};

export const MixedDisabledAndErrorDark: Story = {
  args: {
    steps: SampleSteps,
    activeStep: 1,
  },
  decorators: [withDarkTheme],
};

export const TwoStepsLight: Story = {
  args: {
    steps: sampleStepsTwo,
    activeStep: 0,
  },
  decorators: [withLightTheme],
};

export const TwoStepsDark: Story = {
  args: {
    steps: sampleStepsTwo,
    activeStep: 0,
  },
  decorators: [withDarkTheme],
};

export const FiveStepsLight: Story = {
  args: {
    steps: sampleStepsFive,
    activeStep: 2,
  },
  decorators: [withLightTheme],
};

export const FiveStepsDark: Story = {
  args: {
    steps: sampleStepsFive,
    activeStep: 2,
  },
  decorators: [withDarkTheme],
};

export const FiveStepsFilledLight: Story = {
  args: {
    steps: sampleStepsFive,
    activeStep: 2,
    variant: "filled",
  },
  decorators: [withLightTheme],
};

export const FiveStepsFilledDark: Story = {
  args: {
    steps: sampleStepsFive,
    activeStep: 2,
    variant: "filled",
  },
  decorators: [withDarkTheme],
};

export const SingleStepLight: Story = {
  args: {
    steps: [{ id: "1", label: "Only Step" }],
    activeStep: 0,
  },
  decorators: [withLightTheme],
};

export const SingleStepDark: Story = {
  args: {
    steps: [{ id: "1", label: "Only Step" }],
    activeStep: 0,
  },
  decorators: [withDarkTheme],
};

export const ManyStepsLight: Story = {
  args: {
    activeStep: 3,
    steps: sampleStepsEight,
  },
  decorators: [withLightTheme],
};

export const ManyStepsDark: Story = {
  args: {
    activeStep: 3,
    steps: sampleStepsEight,
  },
  decorators: [withDarkTheme],
};

export const CheckoutFlowStep1Light: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 0,
  },
  decorators: [withLightTheme],
};

export const CheckoutFlowStep1Dark: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 0,
  },
  decorators: [withDarkTheme],
};

export const CheckoutFlowStep2Light: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 1,
  },
  decorators: [withLightTheme],
};

export const CheckoutFlowStep2Dark: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 1,
  },
  decorators: [withDarkTheme],
};

export const CheckoutFlowStep3Light: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 2,
  },
  decorators: [withLightTheme],
};

export const CheckoutFlowStep3Dark: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 2,
  },
  decorators: [withDarkTheme],
};

export const CheckoutFlowCompleteLight: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 4,
  },
  decorators: [withLightTheme],
};

export const CheckoutFlowCompleteDark: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 4,
  },
  decorators: [withDarkTheme],
};

export const VerticalCheckoutLight: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 2,
    orientation: "vertical",
    variant: "filled",
  },
  decorators: [withLightTheme],
};

export const VerticalCheckoutDark: Story = {
  args: {
    steps: SampleCheckoutSteps,
    activeStep: 2,
    orientation: "vertical",
    variant: "filled",
  },
  decorators: [withDarkTheme],
};

export const RegistrationWizardLight: Story = {
  args: {
    steps: SampleRegistrationSteps,
    activeStep: 1,
    variant: "outlined",
  },
  decorators: [withLightTheme],
};

export const RegistrationWizardDark: Story = {
  args: {
    steps: SampleRegistrationSteps,
    activeStep: 1,
    variant: "outlined",
  },
  decorators: [withDarkTheme],
};

export const VerticalOnboardingLight: Story = {
  args: {
    steps: SampleOnboardingSteps,
    activeStep: 2,
    orientation: "vertical",
    variant: "default",
  },
  decorators: [withLightTheme],
};

export const VerticalOnboardingDark: Story = {
  args: {
    steps: SampleOnboardingSteps,
    activeStep: 2,
    orientation: "vertical",
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const VerticalOnboardingFilledLight: Story = {
  args: {
    steps: SampleOnboardingSteps,
    activeStep: 2,
    orientation: "vertical",
    variant: "filled",
  },
  decorators: [withLightTheme],
};

export const VerticalOnboardingFilledDark: Story = {
  args: {
    steps: SampleOnboardingSteps,
    activeStep: 2,
    orientation: "vertical",
    variant: "filled",
  },
  decorators: [withDarkTheme],
};

export const NarrowContainerLight: Story = {
  render: (args) => (
    <View style={{ width: 300 }}>
      <Stepper {...args} />
    </View>
  ),
  args: {
    activeStep: 1,
    steps: sampleStepsThree,
  },
  decorators: [withLightTheme],
};

export const NarrowContainerDark: Story = {
  args: {
    activeStep: 1,
    steps: sampleStepsThree,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 300 }}>
      <Stepper {...args} />
    </View>
  ),
};

export const WideContainerLight: Story = {
  render: (args) => (
    <View style={{ width: 500 }}>
      <Stepper {...args} />
    </View>
  ),
  args: {
    steps: SampleSteps,
    activeStep: 2,
  },
  decorators: [withLightTheme],
};

export const WideContainerDark: Story = {
  args: {
    steps: SampleSteps,
    activeStep: 2,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 500 }}>
      <Stepper {...args} />
    </View>
  ),
};

export const NarrowVerticalLight: Story = {
  render: (args) => (
    <View style={{ width: 200 }}>
      <Stepper {...args} />
    </View>
  ),
  args: {
    orientation: "vertical",
    steps: SampleCheckoutSteps,
    activeStep: 1,
  },
  decorators: [withLightTheme],
};

export const NarrowVerticalDark: Story = {
  args: {
    orientation: "vertical",
    steps: SampleCheckoutSteps,
    activeStep: 1,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 200 }}>
      <Stepper {...args} />
    </View>
  ),
};

export const LongLabelsLight: Story = {
  args: {
    steps: SampleRegistrationSteps,
    activeStep: 1,
  },
  decorators: [withLightTheme],
};

export const LongLabelsDark: Story = {
  args: {
    steps: SampleRegistrationSteps,
    activeStep: 1,
  },
  decorators: [withDarkTheme],
};

export const VerticalLongLabelsLight: Story = {
  args: {
    steps: SampleRegistrationSteps,
    activeStep: 2,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const VerticalLongLabelsDark: Story = {
  args: {
    steps: SampleRegistrationSteps,
    activeStep: 2,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};
