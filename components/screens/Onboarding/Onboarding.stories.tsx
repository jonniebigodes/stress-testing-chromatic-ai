import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { Onboarding } from "./Onboarding";
import {
  onboardingStepLongDescription,
  onboardingStepLongTitle,
  SampleOnboardingData,
} from "./SampleOnboardingData";

const meta = {
  title: "Screens/Onboarding",
  component: Onboarding,
  args: {
    onBack: fn(),
    onNext: fn(),
    onFinish: fn(),
  },
} satisfies Meta<typeof Onboarding>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const FirstStepLight: Story = {
  args: { currentStep: 0 },
  decorators: [withLightTheme],
};

export const FirstStepDark: Story = {
  args: {
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const MiddleStepLight: Story = {
  args: { currentStep: 1 },
  decorators: [withLightTheme],
};

export const MiddleStepDark: Story = {
  args: {
    currentStep: 1,
  },
  decorators: [withDarkTheme],
};

export const LastStepLight: Story = {
  args: { currentStep: 2, isLastStep: true },
  decorators: [withLightTheme],
};

export const LastStepDark: Story = {
  args: {
    currentStep: 2,
    isLastStep: true,
  },
  decorators: [withDarkTheme],
};

export const SingleStepLight: Story = {
  args: {
    steps: SampleOnboardingData.slice(0, 1),
    currentStep: 0,
    isLastStep: true,
  },
  decorators: [withLightTheme],
};

export const SingleStepDark: Story = {
  args: {
    steps: SampleOnboardingData.slice(0, 1),
    currentStep: 0,
    isLastStep: true,
  },
  decorators: [withDarkTheme],
};

export const WithSkipLight: Story = {
  args: { canSkip: true, currentStep: 0 },
  decorators: [withLightTheme],
};

export const WithSkipDark: Story = {
  args: {
    canSkip: true,
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const WithoutSkipLight: Story = {
  args: { canSkip: false, currentStep: 0 },
  decorators: [withLightTheme],
};

export const WithoutSkipDark: Story = {
  args: {
    canSkip: false,
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const BackEnabledLight: Story = {
  args: { currentStep: 1 },
  decorators: [withLightTheme],
};

export const BackEnabledDark: Story = {
  args: {
    currentStep: 1,
  },
  decorators: [withDarkTheme],
};

export const BackDisabledLight: Story = {
  args: { currentStep: 0 },
  decorators: [withLightTheme],
};

export const BackDisabledDark: Story = {
  args: {
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const AllNavigationCallbacksLight: Story = {
  args: {
    currentStep: 1,
    canSkip: true,
  },
  decorators: [withLightTheme],
};

export const AllNavigationCallbacksDark: Story = {
  args: {
    currentStep: 1,
    canSkip: true,
  },
  decorators: [withDarkTheme],
};

export const OneOfThreeLight: Story = {
  args: { currentStep: 0 },
  decorators: [withLightTheme],
};

export const OneOfThreeDark: Story = {
  args: {
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const TwoOfThreeLight: Story = {
  args: { currentStep: 1 },
  decorators: [withLightTheme],
};

export const TwoOfThreeDark: Story = {
  args: {
    currentStep: 1,
  },
  decorators: [withDarkTheme],
};

export const ThreeOfThreeLight: Story = {
  args: { currentStep: 2, isLastStep: true },
  decorators: [withLightTheme],
};

export const ThreeOfThreeDark: Story = {
  args: {
    currentStep: 2,
    isLastStep: true,
  },
  decorators: [withDarkTheme],
};

export const ShortTitleAndDescriptionLight: Story = {
  args: {
    steps: [{ id: "1", title: "Hi", description: "Go.", illustration: "👋" }],
    currentStep: 0,
  },
  decorators: [withLightTheme],
};

export const ShortTitleAndDescriptionDark: Story = {
  args: {
    steps: [{ id: "1", title: "Hi", description: "Go.", illustration: "👋" }],
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const LongTitleLight: Story = {
  args: {
    steps: [onboardingStepLongTitle],
    currentStep: 0,
  },
  decorators: [withLightTheme],
};

export const LongTitleDark: Story = {
  args: {
    steps: [onboardingStepLongTitle],
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const LongDescriptionLight: Story = {
  args: {
    steps: [onboardingStepLongDescription],
    currentStep: 0,
  },
  decorators: [withLightTheme],
};

export const LongDescriptionDark: Story = {
  args: {
    steps: [onboardingStepLongDescription],
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const EmptyDescriptionLight: Story = {
  args: {
    steps: [{ id: "1", title: "Welcome", description: "", illustration: "👋" }],
    currentStep: 0,
  },
  decorators: [withLightTheme],
};

export const EmptyDescriptionDark: Story = {
  args: {
    steps: [{ id: "1", title: "Welcome", description: "", illustration: "👋" }],
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const MultilineDescriptionLight: Story = {
  args: {
    steps: [
      {
        id: "1",
        title: "Key Features",
        description:
          "Organise your work.\nShare with your team.\nTrack your progress.",
        illustration: "📊",
      },
    ],
    currentStep: 0,
  },
  decorators: [withLightTheme],
};

export const MultilineDescriptionDark: Story = {
  args: {
    steps: [
      {
        id: "1",
        title: "Key Features",
        description:
          "Organise your work.\nShare with your team.\nTrack your progress.",
        illustration: "📊",
      },
    ],
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const EmojiIllustrationLight: Story = {
  args: { currentStep: 0 },
  decorators: [withLightTheme],
};

export const EmojiIllustrationDark: Story = {
  args: {
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const RocketIllustrationLight: Story = {
  args: {
    steps: [
      {
        id: "1",
        title: "Launch",
        description: "Start your journey.",
        illustration: "🚀",
      },
    ],
    currentStep: 0,
  },
  decorators: [withLightTheme],
};

export const RocketIllustrationDark: Story = {
  args: {
    steps: [
      {
        id: "1",
        title: "Launch",
        description: "Start your journey.",
        illustration: "🚀",
      },
    ],
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const StarIllustrationLight: Story = {
  args: {
    steps: [
      {
        id: "1",
        title: "Premium",
        description: "Unlock all features.",
        illustration: "⭐",
      },
    ],
    currentStep: 0,
  },
  decorators: [withLightTheme],
};

export const StarIllustrationDark: Story = {
  args: {
    steps: [
      {
        id: "1",
        title: "Premium",
        description: "Unlock all features.",
        illustration: "⭐",
      },
    ],
    currentStep: 0,
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Onboarding {...args} />
    </View>
  ),
  args: { currentStep: 0 },
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  args: {
    currentStep: 0,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Onboarding {...args} />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: (args) => (
    <View style={{ width: 600, flex: 1 }}>
      <Onboarding {...args} />
    </View>
  ),
  args: { currentStep: 1 },
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  args: {
    currentStep: 1,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 600, flex: 1 }}>
      <Onboarding {...args} />
    </View>
  ),
};

export const FiveStepFlowLight: Story = {
  args: {
    currentStep: 2,
    steps: SampleOnboardingData.slice(0, 5),
  },
  decorators: [withLightTheme],
};

export const FiveStepFlowDark: Story = {
  args: {
    currentStep: 2,
    steps: SampleOnboardingData.slice(0, 5),
  },
  decorators: [withDarkTheme],
};

export const NoCallbacksLight: Story = {
  args: { currentStep: 1 },
  decorators: [withLightTheme],
};

export const NoCallbacksDark: Story = {
  args: {
    currentStep: 1,
  },
  decorators: [withDarkTheme],
};

export const MaxStepsLight: Story = {
  args: {
    currentStep: 3,
    steps: SampleOnboardingData.slice(0, 8),
  },
  decorators: [withLightTheme],
};

export const MaxStepsDark: Story = {
  args: {
    currentStep: 3,
    steps: SampleOnboardingData.slice(0, 8),
  },
  decorators: [withDarkTheme],
};

export const GetStartedButtonLight: Story = {
  args: {
    isLastStep: true,
    currentStep: 2,
  },
  decorators: [withLightTheme],
};

export const GetStartedButtonDark: Story = {
  args: {
    isLastStep: true,
    currentStep: 2,
  },
  decorators: [withDarkTheme],
};

export const GatedContentStepsLight: Story = {
  args: {
    currentStep: 0,
    canSkip: false,
    steps: [
      {
        id: "1",
        title: "Gated Content",
        description: "Only for members.",
        illustration: "🚀",
      },
    ],
    isLastStep: false,
  },
  decorators: [withLightTheme],
};

export const GatedContentStepsDark: Story = {
  args: {
    currentStep: 0,
    canSkip: false,
    steps: [
      {
        id: "1",
        title: "Gated Content",
        description: "Only for members.",
        illustration: "🚀",
      },
    ],
    isLastStep: false,
  },
  decorators: [withDarkTheme],
};
