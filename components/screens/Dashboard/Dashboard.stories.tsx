import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Dashboard } from "./Dashboard";
import {
  sampleActivityFeed,
  sampleMetricsData,
  sampleMetricsVeryLargeDisplayValues,
  sampleProgressItems,
  sampleRatingBreakdownItems,
  sampleRatingBreakdownItemsBottomHeavy,
  sampleRatingBreakdownItemsEven,
  SampleReviewsData,
} from "./SampleDashboardData";

const meta = {
  title: "Screens/Dashboard",
  component: Dashboard,
} satisfies Meta<typeof Dashboard>;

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

export const EmptyDashboardLight: Story = {
  args: { metrics: [], progressItems: [], activityFeed: [] },
  decorators: [withLightTheme],
};

export const EmptyDashboardDark: Story = {
  args: {
    metrics: [],
    progressItems: [],
    activityFeed: [],
  },
  decorators: [withDarkTheme],
};

export const AllPositiveMetricsLight: Story = {
  args: {
    metrics: sampleMetricsData.filter((m) => m.changeType === "positive"),
  },
  decorators: [withLightTheme],
};

export const AllPositiveMetricsDark: Story = {
  args: {
    metrics: sampleMetricsData.filter((m) => m.changeType === "positive"),
  },
  decorators: [withDarkTheme],
};

export const AllNegativeMetricsLight: Story = {
  args: {
    metrics: sampleMetricsData.filter((m) => m.changeType === "negative"),
  },
  decorators: [withLightTheme],
};

export const AllNegativeMetricsDark: Story = {
  args: {
    metrics: sampleMetricsData.filter((m) => m.changeType === "negative"),
  },
  decorators: [withDarkTheme],
};

export const MixedMetricsLight: Story = {
  args: {
    metrics: sampleMetricsData,
  },
  decorators: [withLightTheme],
};

export const MixedMetricsDark: Story = {
  args: {
    metrics: sampleMetricsData,
  },
  decorators: [withDarkTheme],
};

export const NoMetricsLight: Story = {
  args: { metrics: [] },
  decorators: [withLightTheme],
};

export const NoMetricsDark: Story = {
  args: {
    metrics: [],
  },
  decorators: [withDarkTheme],
};

export const AllProgressFullLight: Story = {
  args: {
    progressItems: sampleProgressItems.filter((p) => p.value === 100),
  },
  decorators: [withLightTheme],
};

export const AllProgressFullDark: Story = {
  args: {
    progressItems: sampleProgressItems.filter((p) => p.value === 100),
  },
  decorators: [withDarkTheme],
};

export const AllProgressEmptyLight: Story = {
  args: {
    progressItems: sampleProgressItems.filter((p) => p.variant === "primary"),
  },
  decorators: [withLightTheme],
};

export const AllProgressEmptyDark: Story = {
  args: {
    progressItems: sampleProgressItems.filter((p) => p.variant === "primary"),
  },
  decorators: [withDarkTheme],
};

export const MixedProgressLight: Story = {
  args: {
    progressItems: sampleProgressItems.filter(
      (p) => p.value > 20 && p.value < 100,
    ),
  },
  decorators: [withLightTheme],
};

export const MixedProgressDark: Story = {
  args: {
    progressItems: sampleProgressItems.filter(
      (p) => p.value > 20 && p.value < 100,
    ),
  },
  decorators: [withDarkTheme],
};

export const NoProgressLight: Story = {
  args: { progressItems: [] },
  decorators: [withLightTheme],
};

export const NoProgressDark: Story = {
  args: {
    progressItems: [],
  },
  decorators: [withDarkTheme],
};

export const EmptyFeedLight: Story = {
  args: { activityFeed: [] },
  decorators: [withLightTheme],
};

export const EmptyFeedDark: Story = {
  args: {
    activityFeed: [],
  },
  decorators: [withDarkTheme],
};

export const ShortFeedLight: Story = {
  args: {
    activityFeed: sampleActivityFeed.slice(0, 1),
  },
  decorators: [withLightTheme],
};

export const ShortFeedDark: Story = {
  args: {
    activityFeed: sampleActivityFeed.slice(0, 1),
  },
  decorators: [withDarkTheme],
};

export const LongFeedLight: Story = {
  args: {
    activityFeed: sampleActivityFeed,
  },
  render: (args) => <Dashboard {...args} />,
  decorators: [withLightTheme],
};

export const LongFeedDark: Story = {
  args: {
    activityFeed: sampleActivityFeed,
  },
  decorators: [withDarkTheme],
  render: (args) => <Dashboard {...args} />,
};

export const FeedWithAllBadgeTypesLight: Story = {
  args: {
    activityFeed: sampleActivityFeed.slice(0, 5),
  },
  render: (args) => <Dashboard {...args} />,
  decorators: [withLightTheme],
};

export const FeedWithAllBadgeTypesDark: Story = {
  args: {
    activityFeed: sampleActivityFeed.slice(0, 5),
  },
  decorators: [withDarkTheme],
  render: (args) => <Dashboard {...args} />,
};

export const OverviewTabLight: Story = {
  args: { activeTab: "overview" },
  decorators: [withLightTheme],
};

export const OverviewTabDark: Story = {
  args: {
    activeTab: "overview",
  },
  decorators: [withDarkTheme],
};

export const AnalyticsTabLight: Story = {
  args: { activeTab: "analytics" },
  decorators: [withLightTheme],
};

export const AnalyticsTabDark: Story = {
  args: {
    activeTab: "analytics",
  },
  decorators: [withDarkTheme],
};

export const ReportsTabLight: Story = {
  args: { activeTab: "reports" },
  decorators: [withLightTheme],
};

export const ReportsTabDark: Story = {
  args: {
    activeTab: "reports",
  },
  decorators: [withDarkTheme],
};

export const NoUserLight: Story = {
  decorators: [withLightTheme],
};

export const NoUserDark: Story = {
  decorators: [withDarkTheme],
};

export const ShortNameLight: Story = {
  args: { user: { name: "Jo", initials: "J" } },
  decorators: [withLightTheme],
};

export const ShortNameDark: Story = {
  args: {
    user: { name: "Jo", initials: "J" },
  },
  decorators: [withDarkTheme],
};

export const LongNameLight: Story = {
  args: { user: { name: "Alexandra Bartholomew-Henderson", initials: "AB" } },
  decorators: [withLightTheme],
};

export const LongNameDark: Story = {
  args: {
    user: { name: "Alexandra Bartholomew-Henderson", initials: "AB" },
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Dashboard />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Dashboard />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Dashboard />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Dashboard />
    </View>
  ),
};

export const DataHeavyLight: Story = {
  args: {
    metrics: sampleMetricsData,
    progressItems: sampleProgressItems,
    activityFeed: sampleActivityFeed,
  },
  render: (args) => <Dashboard {...args} />,
  decorators: [withLightTheme],
};

export const DataHeavyDark: Story = {
  args: {
    metrics: sampleMetricsData,
    progressItems: sampleProgressItems,
    activityFeed: sampleActivityFeed,
  },
  decorators: [withDarkTheme],
  render: (args) => <Dashboard {...args} />,
};

export const VeryLargeNumbersLight: Story = {
  args: {
    metrics: sampleMetricsVeryLargeDisplayValues,
  },
  decorators: [withLightTheme],
};

export const VeryLargeNumbersDark: Story = {
  args: {
    metrics: sampleMetricsVeryLargeDisplayValues,
  },
  decorators: [withDarkTheme],
};

export const ZeroValuesLight: Story = {
  args: {
    metrics: [
      {
        id: "1",
        label: "Sales",
        value: "0",
        change: "0%",
        changeType: "neutral",
      },
    ],
    progressItems: [{ id: "1", label: "Zero", value: 0, variant: "primary" }],
  },
  decorators: [withLightTheme],
};

export const ZeroValuesDark: Story = {
  args: {
    metrics: [
      {
        id: "1",
        label: "Sales",
        value: "0",
        change: "0%",
        changeType: "neutral",
      },
    ],
    progressItems: [{ id: "1", label: "Zero", value: 0, variant: "primary" }],
  },
  decorators: [withDarkTheme],
};

export const AllBadgeVariantsLight: Story = {
  args: {
    activityFeed: sampleActivityFeed,
  },

  decorators: [withLightTheme],
};

export const AllBadgeVariantsDark: Story = {
  args: {
    activityFeed: sampleActivityFeed,
  },
  decorators: [withDarkTheme],
};

export const RatingTabLight: Story = {
  args: { activeTab: "rating" },
  decorators: [withLightTheme],
};

export const RatingTabDark: Story = {
  args: {
    activeTab: "rating",
  },
  decorators: [withDarkTheme],
};

export const RatingTabLoadingLight: Story = {
  args: { activeTab: "rating", isLoading: true },
  decorators: [withLightTheme],
};

export const RatingTabLoadingDark: Story = {
  args: {
    activeTab: "rating",
    isLoading: true,
  },
  decorators: [withDarkTheme],
};

export const RatingTabHighScoreLight: Story = {
  args: {
    activeTab: "rating",
    averageRating: 4.8,
    totalReviews: 2500,
    ratingBreakdown: sampleRatingBreakdownItems.filter((r) => r.stars >= 4),
  },
  decorators: [withLightTheme],
};

export const RatingTabHighScoreDark: Story = {
  args: {
    activeTab: "rating",
    averageRating: 4.8,
    totalReviews: 2500,
    ratingBreakdown: sampleRatingBreakdownItems.filter((r) => r.stars >= 4),
  },
  decorators: [withDarkTheme],
};

export const RatingTabMidScoreLight: Story = {
  args: {
    activeTab: "rating",
    averageRating: 3.0,
    totalReviews: 800,
    ratingBreakdown: sampleRatingBreakdownItems.filter((r) => r.stars <= 5),
  },
  decorators: [withLightTheme],
};

export const RatingTabMidScoreDark: Story = {
  args: {
    activeTab: "rating",
    averageRating: 3.0,
    totalReviews: 800,
    ratingBreakdown: sampleRatingBreakdownItems.filter((r) => r.stars <= 5),
  },
  decorators: [withDarkTheme],
};

export const RatingTabLowScoreLight: Story = {
  args: {
    activeTab: "rating",
    averageRating: 1.9,
    totalReviews: 450,
    ratingBreakdown: sampleRatingBreakdownItems,
  },
  decorators: [withLightTheme],
};

export const RatingTabLowScoreDark: Story = {
  args: {
    activeTab: "rating",
    averageRating: 1.9,
    totalReviews: 450,
    ratingBreakdown: sampleRatingBreakdownItems,
  },
  decorators: [withDarkTheme],
};

export const RatingTabPerfectScoreLight: Story = {
  args: {
    activeTab: "rating",
    averageRating: 5,
    totalReviews: 1200,
    ratingBreakdown: sampleRatingBreakdownItems.filter((r) => r.stars === 5),
  },
  decorators: [withLightTheme],
};

export const RatingTabPerfectScoreDark: Story = {
  args: {
    activeTab: "rating",
    averageRating: 5,
    totalReviews: 1200,
    ratingBreakdown: sampleRatingBreakdownItems.filter((r) => r.stars === 5),
  },
  decorators: [withDarkTheme],
};

export const RatingTabZeroScoreLight: Story = {
  args: {
    activeTab: "rating",
    averageRating: 0,
    totalReviews: 0,
    ratingBreakdown: sampleRatingBreakdownItems.filter((r) => r.count === 0),
    recentReviews: [],
  },
  decorators: [withLightTheme],
};

export const RatingTabZeroScoreDark: Story = {
  args: {
    activeTab: "rating",
    averageRating: 0,
    totalReviews: 0,
    ratingBreakdown: sampleRatingBreakdownItems.filter((r) => r.count === 0),
    recentReviews: [],
  },
  decorators: [withDarkTheme],
};

export const RatingTabNoReviewsLight: Story = {
  args: { activeTab: "rating", recentReviews: [] },
  decorators: [withLightTheme],
};

export const RatingTabNoReviewsDark: Story = {
  args: {
    activeTab: "rating",
    recentReviews: [],
  },
  decorators: [withDarkTheme],
};

export const RatingTabSingleReviewLight: Story = {
  args: {
    activeTab: "rating",
    recentReviews: SampleReviewsData.slice(0, 1),
  },
  decorators: [withLightTheme],
};

export const RatingTabSingleReviewDark: Story = {
  args: {
    activeTab: "rating",
    recentReviews: SampleReviewsData.slice(0, 1),
  },
  decorators: [withDarkTheme],
};

export const RatingTabAllFiveStarReviewsLight: Story = {
  args: {
    activeTab: "rating",
    averageRating: 5,
    recentReviews: SampleReviewsData.filter((r) => r.rating === 5),
  },
  decorators: [withLightTheme],
};

export const RatingTabAllFiveStarReviewsDark: Story = {
  args: {
    activeTab: "rating",
    averageRating: 5,
    recentReviews: SampleReviewsData.filter((r) => r.rating === 5),
  },
  decorators: [withDarkTheme],
};

export const RatingTabAllOneStarReviewsLight: Story = {
  args: {
    activeTab: "rating",
    averageRating: 1,
    recentReviews: SampleReviewsData.filter((r) => r.rating === 1),
  },
  decorators: [withLightTheme],
};

export const RatingTabAllOneStarReviewsDark: Story = {
  args: {
    activeTab: "rating",
    averageRating: 1,
    recentReviews: SampleReviewsData.filter((r) => r.rating === 1),
  },
  decorators: [withDarkTheme],
};

export const RatingTabEvenBreakdownLight: Story = {
  args: {
    activeTab: "rating",
    averageRating: 3.0,
    totalReviews: 500,
    ratingBreakdown: sampleRatingBreakdownItemsEven,
  },
  decorators: [withLightTheme],
};

export const RatingTabEvenBreakdownDark: Story = {
  args: {
    activeTab: "rating",
    averageRating: 3.0,
    totalReviews: 500,
    ratingBreakdown: sampleRatingBreakdownItemsEven,
  },
  decorators: [withDarkTheme],
};

export const RatingTabBottomHeavyBreakdownLight: Story = {
  args: {
    activeTab: "rating",
    averageRating: 1.6,
    totalReviews: 600,
    ratingBreakdown: sampleRatingBreakdownItemsBottomHeavy,
  },
  decorators: [withLightTheme],
};

export const RatingTabBottomHeavyBreakdownDark: Story = {
  args: {
    activeTab: "rating",
    averageRating: 1.6,
    totalReviews: 600,
    ratingBreakdown: sampleRatingBreakdownItemsBottomHeavy,
  },
  decorators: [withDarkTheme],
};

export const RatingTabNoBreakdownLight: Story = {
  args: { activeTab: "rating", ratingBreakdown: [] },
  decorators: [withLightTheme],
};

export const RatingTabNoBreakdownDark: Story = {
  args: {
    activeTab: "rating",
    ratingBreakdown: [],
  },
  decorators: [withDarkTheme],
};

export const RatingTabLargeReviewCountLight: Story = {
  args: {
    activeTab: "rating",
    averageRating: 4.5,
    totalReviews: 1000000,
  },
  decorators: [withLightTheme],
};

export const RatingTabLargeReviewCountDark: Story = {
  args: {
    activeTab: "rating",
    averageRating: 4.5,
    totalReviews: 1000000,
  },
  decorators: [withDarkTheme],
};

export const RatingTabWithUserLight: Story = {
  args: {
    activeTab: "rating",
    user: { name: "Jane", initials: "JD" },
  },
  decorators: [withLightTheme],
};

export const RatingTabWithUserDark: Story = {
  args: {
    activeTab: "rating",
    user: { name: "Jane", initials: "JD" },
  },
  decorators: [withDarkTheme],
};

export const RatingTabManyReviewsLight: Story = {
  args: {
    activeTab: "rating",
    recentReviews: SampleReviewsData,
  },
  decorators: [withLightTheme],
};

export const RatingTabManyReviewsDark: Story = {
  args: {
    activeTab: "rating",
    recentReviews: SampleReviewsData,
  },
  decorators: [withDarkTheme],
};

export const RatingTabNarrowLight: Story = {
  args: {
    activeTab: "rating",
  },
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Dashboard {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const RatingTabNarrowDark: Story = {
  args: {
    activeTab: "rating",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Dashboard {...args} />
    </View>
  ),
};

export const RatingTabWideLight: Story = {
  args: {
    activeTab: "rating",
  },
  render: (args) => (
    <View style={{ width: 600, flex: 1 }}>
      <Dashboard {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const RatingTabWideDark: Story = {
  args: {
    activeTab: "rating",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 600, flex: 1 }}>
      <Dashboard {...args} />
    </View>
  ),
};
