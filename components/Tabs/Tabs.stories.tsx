import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text } from "react-native";
import { fn } from "storybook/test";
import {
  SampleFiveTabs,
  SampleOptionsTab,
  SampleTabData,
  SampleTabDataDisabled,
  SampleTabDataLongLabels,
  SampleThreeTabs,
} from "./SampleTabData";
import { Tabs } from "./Tabs";

const meta = {
  title: "Tabs",
  component: Tabs,
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultVariantLight: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "1",
    variant: "default",
  },
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "1",
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const PillsVariantLight: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "1",
    variant: "pills",
  },
  decorators: [withLightTheme],
};

export const PillsVariantDark: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "1",
    variant: "pills",
  },
  decorators: [withDarkTheme],
};

export const UnderlineVariantLight: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "1",
    variant: "underline",
  },
  decorators: [withLightTheme],
};

export const UnderlineVariantDark: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "1",
    variant: "underline",
  },
  decorators: [withDarkTheme],
};

export const HorizontalOrientationLight: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "2",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const HorizontalOrientationDark: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "2",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const VerticalOrientationLight: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "2",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const VerticalOrientationDark: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "2",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const TwoTabsLight: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "1",
  },
  decorators: [withLightTheme],
};

export const TwoTabsDark: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "1",
  },
  decorators: [withDarkTheme],
};

export const FiveTabsLight: Story = {
  args: {
    tabs: SampleFiveTabs,
    activeTab: "3",
  },
  decorators: [withLightTheme],
};

export const FiveTabsDark: Story = {
  args: {
    tabs: SampleFiveTabs,
    activeTab: "3",
  },
  decorators: [withDarkTheme],
};

export const TenTabsLight: Story = {
  args: {
    tabs: SampleTabDataLongLabels,
    activeTab: "5",
  },
  decorators: [withLightTheme],
};

export const TenTabsDark: Story = {
  args: {
    tabs: SampleTabDataLongLabels,
    activeTab: "5",
  },
  decorators: [withDarkTheme],
};

export const ScrollableManyTabsLight: Story = {
  args: {
    tabs: SampleTabDataLongLabels,
    activeTab: "7",
    scrollable: true,
  },
  decorators: [withLightTheme],
};

export const ScrollableManyTabsDark: Story = {
  args: {
    tabs: SampleTabDataLongLabels,
    activeTab: "7",
    scrollable: true,
  },
  decorators: [withDarkTheme],
};

export const WithDisabledTabLight: Story = {
  args: {
    tabs: SampleTabDataDisabled,
    activeTab: "1",
  },
  decorators: [withLightTheme],
};

export const WithDisabledTabDark: Story = {
  args: {
    tabs: SampleTabDataDisabled,
    activeTab: "1",
  },
  decorators: [withDarkTheme],
};

export const MultipleDisabledLight: Story = {
  args: {
    tabs: [
      { value: "1", label: "Tab 1" },
      { value: "2", label: "Tab 2", disabled: true },
      { value: "3", label: "Tab 3" },
      { value: "4", label: "Tab 4", disabled: true },
    ],
    activeTab: "1",
  },
  decorators: [withLightTheme],
};

export const MultipleDisabledDark: Story = {
  args: {
    tabs: [
      { value: "1", label: "Tab 1" },
      { value: "2", label: "Tab 2", disabled: true },
      { value: "3", label: "Tab 3" },
      { value: "4", label: "Tab 4", disabled: true },
    ],
    activeTab: "1",
  },
  decorators: [withDarkTheme],
};

export const WithIconsLight: Story = {
  args: {
    activeTab: "2",
  },
  decorators: [withLightTheme],
  render: (args) => (
    <Tabs
      {...args}
      tabs={[
        { value: "1", label: "Home", icon: <Text>🏠</Text> },
        { value: "2", label: "Search", icon: <Text>🔍</Text> },
        { value: "3", label: "Profile", icon: <Text>👤</Text> },
      ]}
    />
  ),
};

export const WithIconsDark: Story = {
  args: {
    activeTab: "2",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Tabs
      {...args}
      tabs={[
        { value: "1", label: "Home", icon: <Text>🏠</Text> },
        { value: "2", label: "Search", icon: <Text>🔍</Text> },
        { value: "3", label: "Profile", icon: <Text>👤</Text> },
      ]}
    />
  ),
};

export const PillsWithIconsLight: Story = {
  args: {
    activeTab: "1",
    variant: "pills",
  },
  decorators: [withLightTheme],
  render: (args) => (
    <Tabs
      {...args}
      tabs={[
        { value: "1", label: "Home", icon: <Text>🏠</Text> },
        { value: "2", label: "Messages", icon: <Text>💬</Text> },
        { value: "3", label: "Settings", icon: <Text>⚙️</Text> },
      ]}
    />
  ),
};

export const PillsWithIconsDark: Story = {
  args: {
    activeTab: "1",
    variant: "pills",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Tabs
      {...args}
      tabs={[
        { value: "1", label: "Home", icon: <Text>🏠</Text> },
        { value: "2", label: "Messages", icon: <Text>💬</Text> },
        { value: "3", label: "Settings", icon: <Text>⚙️</Text> },
      ]}
    />
  ),
};

export const VerticalWithIconsLight: Story = {
  args: {
    activeTab: "2",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
  render: (args) => (
    <Tabs
      {...args}
      tabs={[
        { value: "1", label: "Dashboard", icon: <Text>📊</Text> },
        { value: "2", label: "Analytics", icon: <Text>📈</Text> },
        { value: "3", label: "Reports", icon: <Text>📄</Text> },
      ]}
    />
  ),
};

export const VerticalWithIconsDark: Story = {
  args: {
    activeTab: "2",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Tabs
      {...args}
      tabs={[
        { value: "1", label: "Dashboard", icon: <Text>📊</Text> },
        { value: "2", label: "Analytics", icon: <Text>📈</Text> },
        { value: "3", label: "Reports", icon: <Text>📄</Text> },
      ]}
    />
  ),
};

export const LongLabelsLight: Story = {
  args: {
    tabs: [
      { value: "1", label: "Very Long Tab Label" },
      { value: "2", label: "Another Long Label" },
      { value: "3", label: "Short" },
    ],
    activeTab: "1",
  },
  decorators: [withLightTheme],
};

export const LongLabelsDark: Story = {
  args: {
    tabs: [
      { value: "1", label: "Very Long Tab Label" },
      { value: "2", label: "Another Long Label" },
      { value: "3", label: "Short" },
    ],
    activeTab: "1",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelsLight: Story = {
  args: {
    tabs: [
      { value: "1", label: "A" },
      { value: "2", label: "B" },
      { value: "3", label: "C" },
    ],
    activeTab: "2",
  },
  decorators: [withLightTheme],
};

export const ShortLabelsDark: Story = {
  args: {
    tabs: [
      { value: "1", label: "A" },
      { value: "2", label: "B" },
      { value: "3", label: "C" },
    ],
    activeTab: "2",
  },
  decorators: [withDarkTheme],
};

export const ActiveFirstTabLight: Story = {
  args: {
    tabs: SampleTabData,
    activeTab: "1",
  },
  decorators: [withLightTheme],
};

export const ActiveFirstTabDark: Story = {
  args: {
    tabs: SampleTabData,
    activeTab: "1",
  },
  decorators: [withDarkTheme],
};

export const ActiveLastTabLight: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "3",
  },
  decorators: [withLightTheme],
};

export const ActiveLastTabDark: Story = {
  args: {
    tabs: SampleThreeTabs,
    activeTab: "3",
  },
  decorators: [withDarkTheme],
};

export const ActiveMiddleTabLight: Story = {
  args: {
    tabs: SampleTabData,
    activeTab: "2",
  },
  decorators: [withLightTheme],
};

export const ActiveMiddleTabDark: Story = {
  args: {
    tabs: SampleTabData,
    activeTab: "2",
  },
  decorators: [withDarkTheme],
};

export const PillsVerticalLight: Story = {
  args: {
    tabs: SampleTabData,
    activeTab: "2",
    variant: "pills",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const PillsVerticalDark: Story = {
  args: {
    tabs: SampleTabData,
    activeTab: "2",
    variant: "pills",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const UnderlineVerticalLight: Story = {
  args: {
    tabs: SampleTabData,
    activeTab: "1",
    variant: "underline",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const UnderlineVerticalDark: Story = {
  args: {
    tabs: SampleTabData,
    activeTab: "1",
    variant: "underline",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ScrollableVerticalLight: Story = {
  args: {
    tabs: SampleOptionsTab,
    activeTab: "5",
    orientation: "vertical",
    scrollable: true,
  },
  decorators: [withLightTheme],
};

export const ScrollableVerticalDark: Story = {
  args: {
    tabs: SampleOptionsTab,
    activeTab: "5",
    orientation: "vertical",
    scrollable: true,
  },
  decorators: [withDarkTheme],
};

export const MixedContentLight: Story = {
  args: {
    activeTab: "2",
    tabs: [
      { value: "1", label: "Text Only" },
      { value: "2", label: "With Icon", icon: <Text>⭐</Text> },
      { value: "3", label: "Disabled", disabled: true },
      { value: "4", label: "Long Label Text Here" },
    ],
  },
  decorators: [withLightTheme],
};

export const MixedContentDark: Story = {
  args: {
    activeTab: "2",
    tabs: [
      { value: "1", label: "Text Only" },
      { value: "2", label: "With Icon", icon: <Text>⭐</Text> },
      { value: "3", label: "Disabled", disabled: true },
      { value: "4", label: "Long Label Text Here" },
    ],
  },
  decorators: [withDarkTheme],
};

export const SingleTabLight: Story = {
  args: {
    tabs: [{ value: "1", label: "Only Tab" }],
    activeTab: "1",
  },
  decorators: [withLightTheme],
};

export const SingleTabDark: Story = {
  args: {
    tabs: [{ value: "1", label: "Only Tab" }],
    activeTab: "1",
  },
  decorators: [withDarkTheme],
};

export const AllPillsDisabledLight: Story = {
  args: {
    tabs: SampleTabDataDisabled,
    activeTab: "1",
    variant: "pills",
  },
  decorators: [withLightTheme],
};

export const AllPillsDisabledDark: Story = {
  args: {
    tabs: SampleTabDataDisabled,
    activeTab: "1",
    variant: "pills",
  },
  decorators: [withDarkTheme],
};

export const PillsScrollableLight: Story = {
  args: {
    tabs: SampleOptionsTab,
    activeTab: "3",
    variant: "pills",
    scrollable: true,
  },
  decorators: [withLightTheme],
};

export const PillsScrollableDark: Story = {
  args: {
    tabs: SampleOptionsTab,
    activeTab: "3",
    variant: "pills",
    scrollable: true,
  },
  decorators: [withDarkTheme],
};

export const UnderlineScrollableLight: Story = {
  args: {
    tabs: SampleOptionsTab,
    activeTab: "2",
    variant: "underline",
    scrollable: true,
  },
  decorators: [withLightTheme],
};

export const UnderlineScrollableDark: Story = {
  args: {
    tabs: SampleOptionsTab,
    activeTab: "2",
    variant: "underline",
    scrollable: true,
  },
  decorators: [withDarkTheme],
};
