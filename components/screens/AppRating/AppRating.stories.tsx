import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { AppRating } from "./AppRating";

const meta = {
  title: "Screens/AppRating",
  component: AppRating,
} satisfies Meta<typeof AppRating>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const WithPrefilledRatingLight: Story = {
  args: {
    rating: 4,
  },
  decorators: [withLightTheme],
};

export const WithPrefilledRatingDark: Story = {
  args: {
    rating: 4,
  },
  decorators: [withDarkTheme],
};

export const WithPrefilledCommentLight: Story = {
  args: {
    comment: "The app is smooth and easy to use!",
  },
  decorators: [withLightTheme],
};

export const WithPrefilledCommentDark: Story = {
  args: {
    comment: "The app is smooth and easy to use!",
  },
  decorators: [withDarkTheme],
};

export const WithPrefilledRatingAndCommentLight: Story = {
  args: {
    rating: 5,
    comment: "Absolutely love this app! Best one I've used.",
  },
  decorators: [withLightTheme],
};

export const WithPrefilledRatingAndCommentDark: Story = {
  args: {
    rating: 5,
    comment: "Absolutely love this app! Best one I've used.",
  },
  decorators: [withDarkTheme],
};

export const CustomAppNameLight: Story = {
  args: {
    appName: "Acme App",
    rating: 4,
  },
  decorators: [withLightTheme],
};

export const CustomAppNameDark: Story = {
  args: {
    appName: "Acme App",
    rating: 4,
  },
  decorators: [withDarkTheme],
};

export const SmallStarsLight: Story = {
  args: {
    ratingSize: "small",
    rating: 3,
  },
  decorators: [withLightTheme],
};

export const SmallStarsDark: Story = {
  args: {
    ratingSize: "small",
    rating: 3,
  },
  decorators: [withDarkTheme],
};

export const LargeStarsLight: Story = {
  args: {
    ratingSize: "large",
    rating: 3,
  },
  decorators: [withLightTheme],
};

export const LargeStarsDark: Story = {
  args: {
    ratingSize: "large",
    rating: 3,
  },
  decorators: [withDarkTheme],
};

export const SuccessVariantLight: Story = {
  args: {
    ratingVariant: "success",
    rating: 5,
    comment: "Amazing experience!",
  },
  decorators: [withLightTheme],
};

export const SuccessVariantDark: Story = {
  args: {
    ratingVariant: "success",
    rating: 5,
    comment: "Amazing experience!",
  },
  decorators: [withDarkTheme],
};

export const WarningVariantLight: Story = {
  args: {
    ratingVariant: "warning",
    rating: 3,
    comment: "It's okay, could be better.",
  },
  decorators: [withLightTheme],
};

export const WarningVariantDark: Story = {
  args: {
    ratingVariant: "warning",
    rating: 3,
    comment: "It's okay, could be better.",
  },
  decorators: [withDarkTheme],
};

export const ErrorVariantLight: Story = {
  args: {
    ratingVariant: "error",
    rating: 2,
    comment: "Not satisfied with the recent update.",
  },
  decorators: [withLightTheme],
};

export const ErrorVariantDark: Story = {
  args: {
    ratingVariant: "error",
    rating: 2,
    comment: "Not satisfied with the recent update.",
  },
  decorators: [withDarkTheme],
};

export const SubmittingLight: Story = {
  args: {
    isSubmitting: true,
  },
  decorators: [withLightTheme],
};

export const SubmittingDark: Story = {
  args: {
    isSubmitting: true,
  },
  decorators: [withDarkTheme],
};

export const SubmittingWithContentLight: Story = {
  args: {
    isSubmitting: true,
    rating: 4,
    comment: "Great experience overall!",
  },
  decorators: [withLightTheme],
};

export const SubmittingWithContentDark: Story = {
  args: {
    isSubmitting: true,
    rating: 4,
    comment: "Great experience overall!",
  },
  decorators: [withDarkTheme],
};

export const SubmitSuccessLight: Story = {
  args: {
    isSuccess: true,
  },
  decorators: [withLightTheme],
};

export const SubmitSuccessDark: Story = {
  args: {
    isSuccess: true,
  },
  decorators: [withDarkTheme],
};

export const SubmitErrorLight: Story = {
  args: {
    rating: 3,
    comment: "Decent app.",
    errorMessage: "Something went wrong. Please try again.",
  },
  decorators: [withLightTheme],
};

export const SubmitErrorDark: Story = {
  args: {
    rating: 3,
    comment: "Decent app.",
    errorMessage: "Something went wrong. Please try again.",
  },
  decorators: [withDarkTheme],
};

export const ReadOnlyLight: Story = {
  args: {
    readOnly: true,
    rating: 4,
    comment: "Wonderful app experience!",
  },
  decorators: [withLightTheme],
};

export const ReadOnlyDark: Story = {
  args: {
    readOnly: true,
    rating: 4,
    comment: "Wonderful app experience!",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithContentLight: Story = {
  args: {
    disabled: true,
    rating: 3,
    comment: "Some feedback text here.",
  },
  decorators: [withLightTheme],
};

export const DisabledWithContentDark: Story = {
  args: {
    disabled: true,
    rating: 3,
    comment: "Some feedback text here.",
  },
  decorators: [withDarkTheme],
};

export const WithCharacterCounterLight: Story = {
  args: {
    showCommentCounter: true,
    comment: "Really enjoying the app so far.",
  },
  decorators: [withLightTheme],
};

export const WithCharacterCounterDark: Story = {
  args: {
    showCommentCounter: true,
    comment: "Really enjoying the app so far.",
  },
  decorators: [withDarkTheme],
};

export const WithMaxLengthLight: Story = {
  args: {
    maxCommentLength: 150,
    showCommentCounter: true,
    comment:
      "This app has genuinely improved my daily routine. The interface is clean and intuitive, and the overall performance is rock solid. Highly recommended!",
  },
  decorators: [withLightTheme],
};

export const WithMaxLengthDark: Story = {
  args: {
    maxCommentLength: 150,
    showCommentCounter: true,
    comment:
      "This app has genuinely improved my daily routine. The interface is clean and intuitive, and the overall performance is rock solid. Highly recommended!",
  },
  decorators: [withDarkTheme],
};

export const WithLongCommentLight: Story = {
  args: {
    rating: 4,
    comment:
      "I have been using this app for the past six months and it has genuinely improved my daily workflow. The interface is intuitive, performance is solid, and the team seems to be actively listening to user feedback. Keep up the great work!",
    showCommentCounter: true,
  },
  decorators: [withLightTheme],
};

export const WithLongCommentDark: Story = {
  args: {
    rating: 4,
    comment:
      "I have been using this app for the past six months and it has genuinely improved my daily workflow. The interface is intuitive, performance is solid, and the team seems to be actively listening to user feedback. Keep up the great work!",
    showCommentCounter: true,
  },
  decorators: [withDarkTheme],
};

export const WithCancelButtonLight: Story = {
  args: {
    showCancel: true,
  },
  decorators: [withLightTheme],
};

export const WithCancelButtonDark: Story = {
  args: {
    showCancel: true,
  },
  decorators: [withDarkTheme],
};

export const CustomLabelsLight: Story = {
  args: {
    submitLabel: "Send Feedback",
    cancelLabel: "Maybe Later",
    showCancel: true,
    rating: 4,
  },
  decorators: [withLightTheme],
};

export const CustomLabelsDark: Story = {
  args: {
    submitLabel: "Send Feedback",
    cancelLabel: "Maybe Later",
    showCancel: true,
    rating: 4,
  },
  decorators: [withDarkTheme],
};

export const RatingRequiredLight: Story = {
  args: {
    ratingRequired: true,
    subtitle: "A star rating is required to submit.",
  },
  decorators: [withLightTheme],
};

export const RatingRequiredDark: Story = {
  args: {
    ratingRequired: true,
    subtitle: "A star rating is required to submit.",
  },
  decorators: [withDarkTheme],
};

export const CustomTitleLight: Story = {
  args: {
    title: "How did we do?",
    subtitle: "Help us improve your experience",
    appName: "Acme App",
    rating: 3,
  },
  decorators: [withLightTheme],
};

export const CustomTitleDark: Story = {
  args: {
    title: "How did we do?",
    subtitle: "Help us improve your experience",
    appName: "Acme App",
    rating: 3,
  },
  decorators: [withDarkTheme],
};

export const NarrowLayoutLight: Story = {
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <AppRating {...args} />
    </View>
  ),
  args: {
    rating: 4,
    comment: "Love the app!",
    showCancel: true,
  },
  decorators: [withLightTheme],
};

export const NarrowLayoutDark: Story = {
  args: {
    rating: 4,
    comment: "Love the app!",
    showCancel: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <AppRating {...args} />
    </View>
  ),
};

export const FiveStarRatingLight: Story = {
  args: {
    rating: 5,
    comment: "Perfect!",
    showCancel: false,
  },
  decorators: [withLightTheme],
};

export const FiveStarRatingDark: Story = {
  args: {
    rating: 5,
    comment: "Perfect!",
    showCancel: false,
  },
  decorators: [withDarkTheme],
};
