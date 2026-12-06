import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";

import {
  SampleActivityFeedTimelineItems,
  SampleChangeLogTimelineItems,
  SampleCompletedTimelineItems,
  SampleCurrentTimelineItems,
  SampleDevelopmentTimelineItems,
  SampleDotColorProjectTimelineItems,
  SampleOrderHistoryTimelineItems,
  SampleTaskTimelineItems,
  SampleTimelineItems,
  sampleTimelineItemsOne,
  sampleTimelineItemsSix,
  sampleTimelineItemsThree,
  sampleTimelineItemsTwo,
} from "./SampleTimeLineData";
import { Timeline } from "./Timeline";
const meta = {
  title: "Timeline",
  component: Timeline,
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const HorizontalLight: Story = {
  args: {
    orientation: "horizontal",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const HorizontalDark: Story = {
  args: {
    orientation: "horizontal",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const DefaultVariantLight: Story = {
  args: {
    variant: "default",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    variant: "default",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const OutlinedVariantLight: Story = {
  args: {
    variant: "outlined",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const OutlinedVariantDark: Story = {
  args: {
    variant: "outlined",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const FilledVariantLight: Story = {
  args: {
    variant: "filled",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const FilledVariantDark: Story = {
  args: {
    variant: "filled",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const SolidLineLight: Story = {
  args: {
    lineStyle: "solid",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const SolidLineDark: Story = {
  args: {
    lineStyle: "solid",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const DashedLineLight: Story = {
  args: {
    lineStyle: "dashed",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const DashedLineDark: Story = {
  args: {
    lineStyle: "dashed",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const NoConnectorLight: Story = {
  args: {
    showConnector: false,
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const NoConnectorDark: Story = {
  args: {
    showConnector: false,
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const SmallDotsLight: Story = {
  args: {
    dotSize: "small",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const SmallDotsDark: Story = {
  args: {
    dotSize: "small",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const MediumDotsLight: Story = {
  args: {
    dotSize: "medium",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const MediumDotsDark: Story = {
  args: {
    dotSize: "medium",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const LargeDotsLight: Story = {
  args: {
    dotSize: "large",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const LargeDotsDark: Story = {
  args: {
    dotSize: "large",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const AllCompletedLight: Story = {
  args: {
    items: SampleCompletedTimelineItems,
  },
  decorators: [withLightTheme],
};

export const AllCompletedDark: Story = {
  args: {
    items: SampleCompletedTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const AllPendingLight: Story = {
  args: {
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const AllPendingDark: Story = {
  args: {
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const AllCurrentLight: Story = {
  args: {
    items: SampleCurrentTimelineItems,
  },
  decorators: [withLightTheme],
};

export const AllCurrentDark: Story = {
  args: {
    items: SampleCurrentTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const MixedStatusesLight: Story = {
  args: {
    items: SampleDevelopmentTimelineItems,
  },
  decorators: [withLightTheme],
};

export const MixedStatusesDark: Story = {
  args: {
    items: SampleDevelopmentTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const WithErrorStatusLight: Story = {
  args: {
    items: SampleDevelopmentTimelineItems,
  },
  decorators: [withLightTheme],
};

export const WithErrorStatusDark: Story = {
  args: {
    items: SampleDevelopmentTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const WithWarningStatusLight: Story = {
  args: {
    items: SampleDevelopmentTimelineItems,
  },
  decorators: [withLightTheme],
};

export const WithWarningStatusDark: Story = {
  args: {
    items: SampleDevelopmentTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const WithTimestampsLight: Story = {
  args: {
    items: SampleTimelineItems.filter((item) => item.timestamp !== undefined),
  },
  decorators: [withLightTheme],
};

export const WithTimestampsDark: Story = {
  args: {
    items: SampleTimelineItems.filter((item) => item.timestamp !== undefined),
  },
  decorators: [withDarkTheme],
};

export const WithDescriptionsLight: Story = {
  args: {
    items: SampleTimelineItems.filter((item) => item.description !== undefined),
  },
  decorators: [withLightTheme],
};

export const WithDescriptionsDark: Story = {
  args: {
    items: SampleTimelineItems.filter((item) => item.description !== undefined),
  },
  decorators: [withDarkTheme],
};

export const WithIconsLight: Story = {
  args: {
    items: SampleTimelineItems.filter((item) => item.icon !== undefined),
  },
  decorators: [withLightTheme],
};

export const WithIconsDark: Story = {
  args: {
    items: SampleTimelineItems.filter((item) => item.icon !== undefined),
  },
  decorators: [withDarkTheme],
};

export const WithCustomContentLight: Story = {
  args: {
    items: [],
  },
  render: () => (
    <Timeline
      items={[
        {
          id: "1",
          title: "Pull request merged",
          timestamp: "2 hours ago",
          status: "completed",
          content: (
            <View
              style={{
                backgroundColor: "#F0FFF4",
                borderRadius: 6,
                padding: 8,
                borderLeftWidth: 3,
                borderLeftColor: "#34C759",
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  color: "#1A7A34",
                  fontFamily: "monospace",
                }}
              >
                feat: add Timeline component
              </Text>
              <Text style={{ fontSize: 11, color: "#8E8E93", marginTop: 2 }}>
                +142 −8 · 3 files changed
              </Text>
            </View>
          ),
        },
        {
          id: "2",
          title: "Review requested",
          timestamp: "3 hours ago",
          status: "completed",
          content: (
            <View style={{ flexDirection: "row", gap: 4 }}>
              {["Alice", "Bob", "Carol"].map((name) => (
                <View
                  key={name}
                  style={{
                    backgroundColor: "#E5E5EA",
                    borderRadius: 10,
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                  }}
                >
                  <Text style={{ fontSize: 11 }}>{name}</Text>
                </View>
              ))}
            </View>
          ),
        },
        {
          id: "3",
          title: "CI pipeline running",
          timestamp: "Just now",
          status: "current",
          content: (
            <View style={{ gap: 4 }}>
              {[
                { name: "Lint", done: true },
                { name: "Tests", done: true },
                { name: "Build", done: false },
              ].map((step) => (
                <View
                  key={step.name}
                  style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: step.done ? "#34C759" : "#FF9500",
                    }}
                  />
                  <Text style={{ fontSize: 12, color: "#3C3C43" }}>
                    {step.name}
                  </Text>
                </View>
              ))}
            </View>
          ),
        },
      ]}
    />
  ),
  decorators: [withLightTheme],
};

export const WithCustomContentDark: Story = {
  args: {
    items: [],
  },
  decorators: [withDarkTheme],
  render: () => (
    <Timeline
      items={[
        {
          id: "1",
          title: "Pull request merged",
          timestamp: "2 hours ago",
          status: "completed",
          content: (
            <View
              style={{
                backgroundColor: "#F0FFF4",
                borderRadius: 6,
                padding: 8,
                borderLeftWidth: 3,
                borderLeftColor: "#34C759",
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  color: "#1A7A34",
                  fontFamily: "monospace",
                }}
              >
                feat: add Timeline component
              </Text>
              <Text style={{ fontSize: 11, color: "#8E8E93", marginTop: 2 }}>
                +142 −8 · 3 files changed
              </Text>
            </View>
          ),
        },
        {
          id: "2",
          title: "Review requested",
          timestamp: "3 hours ago",
          status: "completed",
          content: (
            <View style={{ flexDirection: "row", gap: 4 }}>
              {["Alice", "Bob", "Carol"].map((name) => (
                <View
                  key={name}
                  style={{
                    backgroundColor: "#E5E5EA",
                    borderRadius: 10,
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                  }}
                >
                  <Text style={{ fontSize: 11 }}>{name}</Text>
                </View>
              ))}
            </View>
          ),
        },
        {
          id: "3",
          title: "CI pipeline running",
          timestamp: "Just now",
          status: "current",
          content: (
            <View style={{ gap: 4 }}>
              {[
                { name: "Lint", done: true },
                { name: "Tests", done: true },
                { name: "Build", done: false },
              ].map((step) => (
                <View
                  key={step.name}
                  style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: step.done ? "#34C759" : "#FF9500",
                    }}
                  />
                  <Text style={{ fontSize: 12, color: "#3C3C43" }}>
                    {step.name}
                  </Text>
                </View>
              ))}
            </View>
          ),
        },
      ]}
    />
  ),
};

export const RichContentLight: Story = {
  args: {
    items: [],
  },
  render: () => (
    <Timeline
      variant="outlined"
      items={[
        {
          id: "1",
          title: "New comment",
          timestamp: "5 min ago",
          status: "completed",
          description: "johndoe left a comment on your post",
          content: (
            <View
              style={{
                backgroundColor: "#F9F9F9",
                borderRadius: 8,
                padding: 10,
              }}
            >
              <Text
                style={{ fontSize: 13, color: "#3C3C43", fontStyle: "italic" }}
              >
                &quot;Great work on this component!&quot;
              </Text>
            </View>
          ),
        },
        {
          id: "2",
          title: "Milestone reached",
          timestamp: "1 hr ago",
          status: "completed",
          description: "Your project hit 1,000 stars",
          content: (
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <Text style={{ fontSize: 20 }}>⭐</Text>
              <Text
                style={{ fontSize: 14, fontWeight: "700", color: "#FF9500" }}
              >
                1,000 stars
              </Text>
            </View>
          ),
        },
      ]}
    />
  ),
  decorators: [withLightTheme],
};

export const RichContentDark: Story = {
  args: {
    items: [],
  },
  decorators: [withDarkTheme],
  render: () => (
    <Timeline
      variant="outlined"
      items={[
        {
          id: "1",
          title: "New comment",
          timestamp: "5 min ago",
          status: "completed",
          description: "johndoe left a comment on your post",
          content: (
            <View
              style={{
                backgroundColor: "#F9F9F9",
                borderRadius: 8,
                padding: 10,
              }}
            >
              <Text
                style={{ fontSize: 13, color: "#3C3C43", fontStyle: "italic" }}
              >
                &quot;Great work on this component!&quot;
              </Text>
            </View>
          ),
        },
        {
          id: "2",
          title: "Milestone reached",
          timestamp: "1 hr ago",
          status: "completed",
          description: "Your project hit 1,000 stars",
          content: (
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <Text style={{ fontSize: 20 }}>⭐</Text>
              <Text
                style={{ fontSize: 14, fontWeight: "700", color: "#FF9500" }}
              >
                1,000 stars
              </Text>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const AlternatingLight: Story = {
  args: {
    alternating: true,
    items: SampleDevelopmentTimelineItems,
  },
  decorators: [withLightTheme],
};

export const AlternatingDark: Story = {
  args: {
    alternating: true,
    items: SampleDevelopmentTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const AlternatingOutlinedLight: Story = {
  args: {
    alternating: true,
    variant: "outlined",
    items: SampleDevelopmentTimelineItems,
  },
  decorators: [withLightTheme],
};

export const AlternatingOutlinedDark: Story = {
  args: {
    alternating: true,
    variant: "outlined",
    items: SampleDevelopmentTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const SingleItemLight: Story = {
  args: {
    items: sampleTimelineItemsOne,
  },
  decorators: [withLightTheme],
};

export const SingleItemDark: Story = {
  args: {
    items: sampleTimelineItemsOne,
  },
  decorators: [withDarkTheme],
};

export const TwoItemsLight: Story = {
  args: {
    items: sampleTimelineItemsTwo,
  },
  decorators: [withLightTheme],
};

export const TwoItemsDark: Story = {
  args: {
    items: sampleTimelineItemsTwo,
  },
  decorators: [withDarkTheme],
};

export const ManyItemsLight: Story = {
  args: {
    items: SampleTimelineItems,
  },
  decorators: [withLightTheme],
};

export const ManyItemsDark: Story = {
  args: {
    items: SampleTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const LongTitlesLight: Story = {
  args: {
    items: SampleTimelineItems.filter((item) => item.title.length > 20),
  },
  decorators: [withLightTheme],
};

export const LongTitlesDark: Story = {
  args: {
    items: SampleTimelineItems.filter((item) => item.title.length > 20),
  },
  decorators: [withDarkTheme],
};

export const LongDescriptionsLight: Story = {
  args: {
    items: SampleTimelineItems.filter((item) => item.description !== undefined),
  },
  decorators: [withLightTheme],
};

export const LongDescriptionsDark: Story = {
  args: {
    items: SampleTimelineItems.filter((item) => item.description !== undefined),
  },
  decorators: [withDarkTheme],
};

export const OrderHistoryLight: Story = {
  args: {
    variant: "outlined",
    items: SampleOrderHistoryTimelineItems,
  },
  decorators: [withLightTheme],
};

export const OrderHistoryDark: Story = {
  args: {
    variant: "outlined",
    items: SampleOrderHistoryTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const DeliveryTrackingLight: Story = {
  args: {
    dotSize: "large",
    variant: "filled",
    items: SampleOrderHistoryTimelineItems.filter(
      (item) => item.icon !== undefined,
    ),
  },
  decorators: [withLightTheme],
};

export const DeliveryTrackingDark: Story = {
  args: {
    dotSize: "large",
    variant: "filled",
    items: SampleOrderHistoryTimelineItems.filter(
      (item) => item.icon !== undefined,
    ),
  },
  decorators: [withDarkTheme],
};

export const ActivityFeedLight: Story = {
  args: {
    showConnector: false,
    items: SampleActivityFeedTimelineItems,
  },
  decorators: [withLightTheme],
};

export const ActivityFeedDark: Story = {
  args: {
    showConnector: false,
    items: SampleActivityFeedTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const StepProgressLight: Story = {
  args: {
    variant: "outlined",
    dotSize: "large",
    items: SampleTaskTimelineItems,
  },
  decorators: [withLightTheme],
};

export const StepProgressDark: Story = {
  args: {
    variant: "outlined",
    dotSize: "large",
    items: SampleTaskTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const ChangeLogLight: Story = {
  args: {
    variant: "filled",
    lineStyle: "dashed",
    items: SampleChangeLogTimelineItems,
  },
  decorators: [withLightTheme],
};

export const ChangeLogDark: Story = {
  args: {
    variant: "filled",
    lineStyle: "dashed",
    items: SampleChangeLogTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const HorizontalWithStatusesLight: Story = {
  args: {
    orientation: "horizontal",
    items: SampleTaskTimelineItems,
  },
  decorators: [withLightTheme],
};

export const HorizontalWithStatusesDark: Story = {
  args: {
    orientation: "horizontal",
    items: SampleTaskTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const HorizontalLargeDotsLight: Story = {
  args: {
    orientation: "horizontal",
    dotSize: "large",
    items: SampleTimelineItems.filter((item) => item.icon !== undefined),
  },
  decorators: [withLightTheme],
};

export const HorizontalLargeDotsDark: Story = {
  args: {
    orientation: "horizontal",
    dotSize: "large",
    items: SampleTimelineItems.filter((item) => item.icon !== undefined),
  },
  decorators: [withDarkTheme],
};

export const HorizontalManyItemsLight: Story = {
  args: {
    orientation: "horizontal",
    items: SampleTimelineItems,
  },
  decorators: [withLightTheme],
};

export const HorizontalManyItemsDark: Story = {
  args: {
    orientation: "horizontal",
    items: SampleTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const HorizontalDashedLight: Story = {
  args: {
    orientation: "horizontal",
    lineStyle: "dashed",
    items: SampleChangeLogTimelineItems,
  },
  decorators: [withLightTheme],
};

export const HorizontalDashedDark: Story = {
  args: {
    orientation: "horizontal",
    lineStyle: "dashed",
    items: SampleChangeLogTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const HorizontalNoConnectorLight: Story = {
  args: {
    orientation: "horizontal",
    showConnector: false,
    items: SampleDotColorProjectTimelineItems,
  },
  decorators: [withLightTheme],
};

export const HorizontalNoConnectorDark: Story = {
  args: {
    orientation: "horizontal",
    showConnector: false,
    items: SampleDotColorProjectTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const FilledDashedLight: Story = {
  args: {
    variant: "filled",
    lineStyle: "dashed",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const FilledDashedDark: Story = {
  args: {
    variant: "filled",
    lineStyle: "dashed",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const OutlinedLargeDotsLight: Story = {
  args: {
    variant: "outlined",
    dotSize: "large",
    items: sampleTimelineItemsThree,
  },
  decorators: [withLightTheme],
};

export const OutlinedLargeDotsDark: Story = {
  args: {
    variant: "outlined",
    dotSize: "large",
    items: sampleTimelineItemsThree,
  },
  decorators: [withDarkTheme],
};

export const SmallCompactLight: Story = {
  args: {
    dotSize: "small",
    variant: "outlined",
    items: sampleTimelineItemsSix,
  },
  decorators: [withLightTheme],
};

export const SmallCompactDark: Story = {
  args: {
    dotSize: "small",
    variant: "outlined",
    items: sampleTimelineItemsSix,
  },
  decorators: [withDarkTheme],
};

export const AlternatingLargeDotsLight: Story = {
  args: {
    alternating: true,
    dotSize: "large",
    variant: "filled",
    items: SampleTaskTimelineItems,
  },
  decorators: [withLightTheme],
};

export const AlternatingLargeDotsDark: Story = {
  args: {
    alternating: true,
    dotSize: "large",
    variant: "filled",
    items: SampleTaskTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const CustomDotColorsLight: Story = {
  args: {
    items: SampleDotColorProjectTimelineItems,
  },
  decorators: [withLightTheme],
};

export const CustomDotColorsDark: Story = {
  args: {
    items: SampleDotColorProjectTimelineItems,
  },
  decorators: [withDarkTheme],
};

export const WithEmojiLight: Story = {
  args: {
    dotSize: "large",
    variant: "outlined",
    items: SampleTimelineItems.filter((item) => item.icon !== undefined),
  },
  decorators: [withLightTheme],
};

export const WithEmojiDark: Story = {
  args: {
    dotSize: "large",
    variant: "outlined",
    items: SampleTimelineItems.filter((item) => item.icon !== undefined),
  },
  decorators: [withDarkTheme],
};
