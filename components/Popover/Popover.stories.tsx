import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Popover } from "./Popover";

const meta = {
  title: "Popover",
  component: Popover,
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

const RichContentPopover = () => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={{ alignItems: "center" }}>
      <Pressable
        onPress={() => setVisible(true)}
        style={{ backgroundColor: "#007AFF", padding: 12, borderRadius: 8 }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
          Open Rich Popover
        </Text>
      </Pressable>
      <Popover
        visible={visible}
        onClose={() => setVisible(false)}
        title="Options"
      >
        <View style={{ gap: 12 }}>
          <Pressable onPress={() => setVisible(false)}>
            <Text style={{ fontSize: 15, color: "#007AFF" }}>✏️ Edit</Text>
          </Pressable>
          <Pressable onPress={() => setVisible(false)}>
            <Text style={{ fontSize: 15, color: "#FF9500" }}>📋 Duplicate</Text>
          </Pressable>
          <Pressable onPress={() => setVisible(false)}>
            <Text style={{ fontSize: 15, color: "#FF3B30" }}>🗑 Delete</Text>
          </Pressable>
        </View>
      </Popover>
    </View>
  );
};

// ─── Helper ───────────────────────────────────────────────────────────────────

const PopoverWrapper = ({
  title,
  variant,
  position,
  maxWidth,
  body,
}: {
  title?: string;
  variant?: "default" | "dark" | "light";
  position?: "top" | "bottom" | "left" | "right";
  maxWidth?: number;
  body?: string;
}) => {
  const [visible, setVisible] = useState(false);
  return (
    <View style={{ alignItems: "center" }}>
      <Pressable
        onPress={() => setVisible(true)}
        style={{
          backgroundColor: "#007AFF",
          paddingVertical: 10,
          paddingHorizontal: 20,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
          Open Popover
        </Text>
      </Pressable>
      <Popover
        visible={visible}
        onClose={() => setVisible(false)}
        title={title}
        variant={variant}
        position={position}
        maxWidth={maxWidth}
      >
        <Text
          style={{
            fontSize: 14,
            color: variant === "dark" ? "#EBEBF5" : "#000000",
          }}
        >
          {body ??
            "This is the popover content. It can contain any React Native elements."}
        </Text>
      </Popover>
    </View>
  );
};

// Theme variants
export const DefaultVariantLight: Story = {
  args: {
    title: "Default",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    title: "Default",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const DarkVariantLight: Story = {
  args: {
    title: "Dark Variant",
    variant: "dark",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const DarkVariantDark: Story = {
  args: {
    title: "Dark Variant",
    variant: "dark",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const LightVariantLight: Story = {
  args: {
    title: "Light Variant",
    variant: "light",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const LightVariantDark: Story = {
  args: {
    title: "Light Variant",
    variant: "light",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const PositionBottomLight: Story = {
  args: {
    title: "Bottom Position",
    position: "bottom",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const PositionBottomDark: Story = {
  args: {
    title: "Bottom Position",
    position: "bottom",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const PositionTopLight: Story = {
  args: {
    title: "Top Position",
    position: "top",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const PositionTopDark: Story = {
  args: {
    title: "Top Position",
    position: "top",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const PositionLeftLight: Story = {
  args: {
    title: "Left Position",
    position: "left",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const PositionLeftDark: Story = {
  args: {
    title: "Left Position",
    position: "left",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const PositionRightLight: Story = {
  args: {
    title: "Right Position",
    position: "right",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const PositionRightDark: Story = {
  args: {
    title: "Right Position",
    position: "right",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const WithTitleLight: Story = {
  args: {
    title: "Popover Title",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const WithTitleDark: Story = {
  args: {
    title: "Popover Title",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const WithoutTitleLight: Story = {
  render: () => (
    <PopoverWrapper body="No title — just content inside the popover." />
  ),
  decorators: [withLightTheme],
};

export const WithoutTitleDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <PopoverWrapper body="No title — just content inside the popover." />
  ),
};

export const ShortContentLight: Story = {
  args: {
    title: "Quick note",
  },
  render: (args) => <PopoverWrapper {...args} body="Done!" />,
  decorators: [withLightTheme],
};

export const ShortContentDark: Story = {
  args: {
    title: "Quick note",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} body="Done!" />,
};

export const LongContentLight: Story = {
  args: {
    title: "Description",
  },
  render: (args) => (
    <PopoverWrapper
      {...args}
      body="This popover contains a longer description that may span multiple lines to demonstrate how the panel reflows its content gracefully."
    />
  ),
  decorators: [withLightTheme],
};

export const LongContentDark: Story = {
  args: {
    title: "Description",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <PopoverWrapper
      {...args}
      body="This popover contains a longer description that may span multiple lines to demonstrate how the panel reflows its content gracefully."
    />
  ),
};

export const RichContentLight: Story = {
  render: () => <RichContentPopover />,
  decorators: [withLightTheme],
};

export const RichContentDark: Story = {
  decorators: [withDarkTheme],
  render: () => <RichContentPopover />,
};

export const NarrowMaxWidthLight: Story = {
  args: {
    title: "Narrrow (180)",
    maxWidth: 180,
  },
  render: (args) => <PopoverWrapper {...args} body="Narrow popover." />,
  decorators: [withLightTheme],
};

export const NarrowMaxWidthDark: Story = {
  args: {
    title: "Narrrow (180)",
    maxWidth: 180,
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} body="Narrow popover." />,
};

export const WideMaxWidthLight: Story = {
  args: {
    title: "Wide (380)",
    maxWidth: 380,
  },
  render: (args) => (
    <PopoverWrapper {...args} body="Wide popover with more room for content." />
  ),
  decorators: [withLightTheme],
};

export const WideMaxWidthDark: Story = {
  args: {
    title: "Wide (380)",
    maxWidth: 380,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <PopoverWrapper {...args} body="Wide popover with more room for content." />
  ),
};

export const DarkNoTitleLight: Story = {
  args: {
    variant: "dark",
  },
  render: (args) => (
    <PopoverWrapper {...args} body="Dark popover without a title." />
  ),
  decorators: [withLightTheme],
};

export const DarkNoTitleDark: Story = {
  args: {
    variant: "dark",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <PopoverWrapper {...args} body="Dark popover without a title." />
  ),
};

export const DarkWithTitleLight: Story = {
  args: {
    variant: "dark",
    title: "Dark Popover",
  },
  render: (args) => <PopoverWrapper {...args} body="Content in dark mode." />,
  decorators: [withLightTheme],
};

export const DarkWithTitleDark: Story = {
  args: {
    variant: "dark",
    title: "Dark Popover",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} body="Content in dark mode." />,
};

export const DarkBottomPositionLight: Story = {
  args: {
    variant: "dark",
    position: "bottom",
    title: "Dark Bottom",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const DarkBottomPositionDark: Story = {
  args: {
    variant: "dark",
    position: "bottom",
    title: "Dark Bottom",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const LightTopPositionLight: Story = {
  args: {
    variant: "light",
    position: "top",
    title: "Light Top",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const LightTopPositionDark: Story = {
  args: {
    variant: "light",
    position: "top",
    title: "Light Top",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const DefaultRightNarrowLight: Story = {
  args: {
    position: "right",
    maxWidth: 200,
    title: "Right Narrow",
  },
  render: (args) => <PopoverWrapper {...args} body="Compact content." />,
  decorators: [withLightTheme],
};

export const DefaultRightNarrowDark: Story = {
  args: {
    position: "right",
    maxWidth: 200,
    title: "Right Narrow",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} body="Compact content." />,
};

export const LightNoTitleLight: Story = {
  args: {
    variant: "light",
    position: "top",
    title: "Light Top",
  },
  render: (args) => (
    <PopoverWrapper {...args} body="Light variant without a title." />
  ),
  decorators: [withLightTheme],
};

export const LightNoTitleDark: Story = {
  args: {
    variant: "light",
    position: "top",
    title: "Light Top",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <PopoverWrapper {...args} body="Light variant without a title." />
  ),
};

export const LightWithTitleBottomLight: Story = {
  args: {
    variant: "light",
    position: "bottom",
    title: "Light Bottom",
  },
  render: (args) => <PopoverWrapper {...args} />,
  decorators: [withLightTheme],
};

export const LightWithTitleBottomDark: Story = {
  args: {
    variant: "light",
    position: "bottom",
    title: "Light Bottom",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} />,
};

export const DefaultLeftPositionLight: Story = {
  args: {
    position: "left",
    title: "Left Arrow",
  },
  render: (args) => <PopoverWrapper {...args} body="Arrow points left." />,
  decorators: [withLightTheme],
};

export const DefaultLeftPositionDark: Story = {
  args: {
    position: "left",
    title: "Left Arrow",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} body="Arrow points left." />,
};

export const DarkRightWideLight: Story = {
  args: {
    variant: "dark",
    position: "right",
    maxWidth: 320,
    title: "Dark Wide",
  },
  render: (args) => (
    <PopoverWrapper {...args} body="Wide dark popover on the right side." />
  ),
  decorators: [withLightTheme],
};

export const DarkRightWideDark: Story = {
  args: {
    variant: "dark",
    position: "right",
    maxWidth: 320,
    title: "Dark Wide",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <PopoverWrapper {...args} body="Wide dark popover on the right side." />
  ),
};

export const DefaultNoTitleShortLight: Story = {
  args: {
    maxWidth: 180,
  },
  render: (args) => <PopoverWrapper {...args} body="Just a quick tooltip." />,
  decorators: [withLightTheme],
};

export const DefaultNoTitleShortDark: Story = {
  args: {
    maxWidth: 180,
  },
  render: (args) => <PopoverWrapper {...args} body="Just a quick tooltip." />,
  decorators: [withDarkTheme],
};

export const LightLongContentLight: Story = {
  args: {
    variant: "light",
    title: "Info",
    maxWidth: 300,
  },
  render: (args) => (
    <PopoverWrapper
      {...args}
      body="This light variant popover has a longer description to show how the panel expands vertically to fit the content."
    />
  ),
  decorators: [withLightTheme],
};

export const LightLongContentDark: Story = {
  args: {
    variant: "light",
    title: "Info",
    maxWidth: 300,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <PopoverWrapper
      {...args}
      body="This light variant popover has a longer description to show how the panel expands vertically to fit the content."
    />
  ),
};

export const DarkTopNarrowLight: Story = {
  args: {
    variant: "dark",
    position: "top",
    maxWidth: 200,
    title: "Dark Top",
  },
  render: (args) => <PopoverWrapper {...args} body="Narrow dark popover." />,
  decorators: [withLightTheme],
};

export const DarkTopNarrowDark: Story = {
  args: {
    variant: "dark",
    position: "top",
    maxWidth: 200,
    title: "Dark Top",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} body="Narrow dark popover." />,
};

export const DarkLeftPositionLight: Story = {
  args: {
    variant: "dark",
    position: "left",
    title: "Dark Left",
  },
  render: (args) => <PopoverWrapper {...args} body="Dark popover on the left." />,
  decorators: [withLightTheme],
};

export const DarkLeftPositionDark: Story = {
  args: {
    variant: "dark",
    position: "left",
    title: "Dark Left",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} body="Dark popover on the left." />,
};

export const LightRightPositionLight: Story = {
  args: {
    variant: "light",
    position: "right",
    title: "Light Right",
  },
  render: (args) => <PopoverWrapper {...args} body="Light popover on the right." />,
  decorators: [withLightTheme],
};

export const LightRightPositionDark: Story = {
  args: {
    variant: "light",
    position: "right",
    title: "Light Right",
  },
  decorators: [withDarkTheme],
  render: (args) => <PopoverWrapper {...args} body="Light popover on the right." />,
};
