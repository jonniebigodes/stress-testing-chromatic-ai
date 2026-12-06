import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { fn } from "storybook/test";
import {
  SampleDeepNodes,
  SampleThreeLevelNodes,
  SampleTwoLevelNodes,
  SampleWithDisabledNodes,
  SampleWithIconsNodes,
} from "./SampleTreeNodeData";
import { TreeView } from "./TreeView";

const meta = {
  title: "TreeView",
  component: TreeView,
  args: {
    onToggle: fn(),
  },
} satisfies Meta<typeof TreeView>;

export default meta;
type Story = StoryObj<typeof meta>;

const ControlledToggleTreeView = () => {
  const [keys, setKeys] = useState<Set<string>>(new Set());

  const handleToggle = (key: string) => {
    setKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <TreeView
      nodes={SampleThreeLevelNodes}
      expandedKeys={keys}
      onToggle={handleToggle}
      variant="bordered"
      showIcons
    />
  );
};

export const DefaultVariantLight: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    variant: "default",
  },
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const BorderedVariantLight: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    variant: "bordered",
  },
  decorators: [withLightTheme],
};

export const BorderedVariantDark: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    variant: "bordered",
  },
  decorators: [withDarkTheme],
};

export const LinedVariantLight: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    variant: "lined",
  },
  decorators: [withLightTheme],
};

export const LinedVariantDark: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    variant: "lined",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumSizeLight: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumSizeDark: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const WithDefaultIconsLight: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    showIcons: true,
  },
  decorators: [withLightTheme],
};

export const WithDefaultIconsDark: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
    showIcons: true,
  },
  decorators: [withDarkTheme],
};

export const WithCustomIconsLight: Story = {
  args: {
    showIcons: true,
    nodes: SampleWithIconsNodes,
  },
  decorators: [withLightTheme],
};

export const WithCustomIconsDark: Story = {
  args: {
    showIcons: true,
    nodes: SampleWithIconsNodes,
  },
  decorators: [withDarkTheme],
};

export const WithoutIconsLight: Story = {
  args: {
    showIcons: false,
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withLightTheme],
};

export const WithoutIconsDark: Story = {
  args: {
    showIcons: false,
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withDarkTheme],
};

export const TwoLevelsLight: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withLightTheme],
};

export const TwoLevelsDark: Story = {
  args: {
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withDarkTheme],
};

export const ThreeLevelsLight: Story = {
  args: {
    nodes: SampleThreeLevelNodes,
  },
  decorators: [withLightTheme],
};

export const ThreeLevelsDark: Story = {
  args: {
    nodes: SampleThreeLevelNodes,
  },
  decorators: [withDarkTheme],
};

export const FourLevelsLight: Story = {
  args: {
    nodes: SampleDeepNodes,
  },
  decorators: [withLightTheme],
};

export const FourLevelsDark: Story = {
  args: {
    nodes: SampleDeepNodes,
  },
  decorators: [withDarkTheme],
};

export const WithDisabledNodesLight: Story = {
  args: {
    nodes: SampleWithDisabledNodes,
  },
  decorators: [withLightTheme],
};

export const WithDisabledNodesDark: Story = {
  args: {
    nodes: SampleWithDisabledNodes,
  },
  decorators: [withDarkTheme],
};

export const IndentNarrowLight: Story = {
  args: {
    nodes: SampleThreeLevelNodes,
    indent: 12,
  },
  decorators: [withLightTheme],
};

export const IndentNarrowDark: Story = {
  args: {
    nodes: SampleThreeLevelNodes,
    indent: 12,
  },
  decorators: [withDarkTheme],
};

export const IndentWideLight: Story = {
  args: {
    indent: 32,
    nodes: SampleThreeLevelNodes,
  },
  decorators: [withLightTheme],
};

export const IndentWideDark: Story = {
  args: {
    indent: 32,
    nodes: SampleThreeLevelNodes,
  },
  decorators: [withDarkTheme],
};

export const AllCollapsedLight: Story = {
  args: {
    expandedKeys: new Set(),
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withLightTheme],
};

export const AllCollapsedDark: Story = {
  args: {
    expandedKeys: new Set(),
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withDarkTheme],
};

export const PreExpandedLight: Story = {
  args: {
    expandedKeys: new Set(["fruits", "vegetables"]),
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withLightTheme],
};

export const PreExpandedDark: Story = {
  args: {
    expandedKeys: new Set(["fruits", "vegetables"]),
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withDarkTheme],
};

export const ControlledToggleLight: Story = {
  render: () => <ControlledToggleTreeView />,
  decorators: [withLightTheme],
};

export const ControlledToggleDark: Story = {
  render: () => <ControlledToggleTreeView />,
  decorators: [withDarkTheme],
};

export const FileSystemLight: Story = {
  args: {
    nodes: SampleThreeLevelNodes,
    showIcons: true,
    variant: "lined",
  },
  decorators: [withLightTheme],
};

export const FileSystemDark: Story = {
  args: {
    nodes: SampleThreeLevelNodes,
    showIcons: true,
    variant: "lined",
  },
  decorators: [withDarkTheme],
};

export const CategoryTreeLight: Story = {
  args: {
    variant: "bordered",
    size: "medium",
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withLightTheme],
};

export const CategoryTreeDark: Story = {
  args: {
    variant: "bordered",
    size: "medium",
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withDarkTheme],
};

export const LongLabelsLight: Story = {
  args: {
    nodes: [
      {
        key: "parent",
        label: "This is a very long parent node label that may wrap",
        children: [
          { key: "child1", label: "Child with a reasonably long label too" },
          { key: "child2", label: "Another child node" },
        ],
      },
    ],
  },
  decorators: [withLightTheme],
};

export const LongLabelsDark: Story = {
  args: {
    nodes: [
      {
        key: "parent",
        label: "This is a very long parent node label that may wrap",
        children: [
          { key: "child1", label: "Child with a reasonably long label too" },
          { key: "child2", label: "Another child node" },
        ],
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const BorderedSmallWithIconsLight: Story = {
  args: {
    size: "small",
    variant: "bordered",
    showIcons: true,
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withLightTheme],
};

export const BorderedSmallWithIconsDark: Story = {
  args: {
    size: "small",
    variant: "bordered",
    showIcons: true,
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withDarkTheme],
};

export const LinedLargeNoIconsLight: Story = {
  args: {
    size: "large",
    variant: "lined",
    showIcons: false,
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withLightTheme],
};

export const LinedLargeNoIconsDark: Story = {
  args: {
    size: "large",
    variant: "lined",
    showIcons: false,
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withDarkTheme],
};

export const DeepBorderedWithCustomIconsLight: Story = {
  args: {
    nodes: SampleWithIconsNodes,
    variant: "bordered",
    showIcons: true,
  },
  decorators: [withLightTheme],
};

export const DeepBorderedWithCustomIconsDark: Story = {
  args: {
    nodes: SampleWithIconsNodes,
    variant: "bordered",
    showIcons: true,
  },
  decorators: [withDarkTheme],
};

export const SingleRootNodeLight: Story = {
  args: {
    nodes: [{ key: "root", label: "Root Node" }],
  },
  decorators: [withLightTheme],
};

export const SingleRootNodeDark: Story = {
  args: {
    nodes: [{ key: "root", label: "Root Node" }],
  },
  decorators: [withDarkTheme],
};

export const FlatListLight: Story = {
  args: {
    nodes: [
      { key: "a", label: "Alpha" },
      { key: "b", label: "Beta" },
      { key: "c", label: "Gamma" },
    ],
  },
  decorators: [withLightTheme],
};

export const FlatListDark: Story = {
  args: {
    nodes: [
      { key: "a", label: "Alpha" },
      { key: "b", label: "Beta" },
      { key: "c", label: "Gamma" },
    ],
  },
  decorators: [withDarkTheme],
};

export const DefaultMediumWithIconsLight: Story = {
  args: {
    nodes: SampleWithIconsNodes,
    variant: "default",
    size: "medium",
    showIcons: true,
  },
  decorators: [withLightTheme],
};

export const DefaultMediumWithIconsDark: Story = {
  args: {
    nodes: SampleWithIconsNodes,
    variant: "default",
    size: "medium",
    showIcons: true,
  },
  decorators: [withDarkTheme],
};

export const LinedSmallWithIconsLight: Story = {
  args: {
    variant: "lined",
    size: "small",
    showIcons: true,
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withLightTheme],
};

export const LinedSmallWithIconsDark: Story = {
  args: {
    variant: "lined",
    size: "small",
    showIcons: true,
    nodes: SampleTwoLevelNodes,
  },
  decorators: [withDarkTheme],
};
