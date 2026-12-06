// @ts-nocheck
import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";
import { fn } from "storybook/test";
import { Collapsible } from "./Collapsible";

const meta = {
  title: "Collapsible",
  component: Collapsible,
  args: {
    onToggle: fn(),
  },
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const UncontrolledClosedLight: Story = {
  args: {
    title: "Click to expand",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This is the collapsible content</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const UncontrolledClosedDark: Story = {
  args: {
    title: "Click to expand",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This is the collapsible content</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const ControlledOpenLight: Story = {
  args: {
    isOpen: true,
    title: "This is open",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This content is visible</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const ControlledOpenDark: Story = {
  args: {
    isOpen: true,
    title: "This is open",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This content is visible</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const ControlledClosedLight: Story = {
  args: {
    isOpen: false,
    title: "This is closed",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This content is hidden</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const ControlledClosedDark: Story = {
  args: {
    isOpen: false,
    title: "This is closed",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This content is hidden</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const WithShortTitleLight: Story = {
  args: {
    title: "Info",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Details here</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const WithShortTitleDark: Story = {
  args: {
    title: "Info",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Details here</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const WithLongTitleLight: Story = {
  args: {
    title:
      "This is a very long title that might wrap to multiple lines depending on screen size",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Content</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const WithLongTitleDark: Story = {
  args: {
    title:
      "This is a very long title that might wrap to multiple lines depending on screen size",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Content</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const WithShortContentLight: Story = {
  args: {
    title: "Short Content",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Brief</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const WithShortContentDark: Story = {
  args: {
    title: "Short Content",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Brief</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const WithLongContentLight: Story = {
  args: {
    title: "Long Content",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>
        This is a very long content section that contains multiple paragraphs
        and sentences. It demonstrates how the collapsible component handles
        large amounts of text and ensures smooth animation even with variable
        content heights. Lorem ipsum dolor sit amet, consectetur adipiscing
        elit.
      </Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const WithLongContentDark: Story = {
  args: {
    title: "Long Content",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>
        This is a very long content section that contains multiple paragraphs
        and sentences. It demonstrates how the collapsible component handles
        large amounts of text and ensures smooth animation even with variable
        content heights. Lorem ipsum dolor sit amet, consectetur adipiscing
        elit.
      </Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const WithRichContentLight: Story = {
  args: {
    title: "Rich Content",
  },
  render: (args) => (
    <Collapsible {...args}>
      <View style={{ gap: 12 }}>
        <Text style={{ fontWeight: "bold" }}>Section 1</Text>
        <Text>Some paragraph text with information.</Text>
        <Text style={{ fontWeight: "bold" }}>Section 2</Text>
        <Text>More detailed information here.</Text>
      </View>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const WithRichContentDark: Story = {
  args: {
    title: "Rich Content",
  },
  render: (args) => (
    <Collapsible {...args}>
      <View style={{ gap: 12 }}>
        <Text style={{ fontWeight: "bold" }}>Section 1</Text>
        <Text>Some paragraph text with information.</Text>
        <Text style={{ fontWeight: "bold" }}>Section 2</Text>
        <Text>More detailed information here.</Text>
      </View>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const FastAnimationLight: Story = {
  args: {
    title: "Fast Animation (150ms)",
    animationDuration: 150,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This animates quickly</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const FastAnimationDark: Story = {
  args: {
    title: "Fast Animation (150ms)",
    animationDuration: 150,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This animates quickly</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const SlowAnimationLight: Story = {
  args: {
    title: "Slow Animation (600ms)",
    animationDuration: 600,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This animates slowly</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const SlowAnimationDark: Story = {
  args: {
    title: "Slow Animation (600ms)",
    animationDuration: 600,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This animates slowly</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const DefaultAnimationLight: Story = {
  args: {
    title: "Default Animation (300ms)",
    animationDuration: 300,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Default animation speed</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const DefaultAnimationDark: Story = {
  args: {
    title: "Default Animation (300ms)",
    animationDuration: 300,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Default animation speed</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const CustomHeaderLight: Story = {
  render: () => (
    <Collapsible
      renderHeader={() => (
        <View style={{ flexDirection: "row", gap: 8, padding: 8 }}>
          <Text style={{ fontSize: 20 }}>📄</Text>
          <Text style={{ fontSize: 16, fontWeight: "bold" }}>
            Custom Header
          </Text>
        </View>
      )}
    >
      <Text>Content with custom header</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const CustomHeaderDark: Story = {
  render: () => (
    <Collapsible
      renderHeader={() => (
        <View style={{ flexDirection: "row", gap: 8, padding: 8 }}>
          <Text style={{ fontSize: 20 }}>📄</Text>
          <Text style={{ fontSize: 16, fontWeight: "bold" }}>
            Custom Header
          </Text>
        </View>
      )}
    >
      <Text>Content with custom header</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const CustomHeaderWithIconLight: Story = {
  render: () => (
    <Collapsible
      renderHeader={() => (
        <View
          style={{
            flexDirection: "row",
            gap: 12,
            padding: 12,
            backgroundColor: "#007AFF",
          }}
        >
          <Text style={{ fontSize: 16, color: "white" }}>⚡</Text>
          <Text style={{ fontSize: 16, fontWeight: "600", color: "white" }}>
            Styled Header
          </Text>
        </View>
      )}
    >
      <Text>Content with styled header</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const CustomHeaderWithIconDark: Story = {
  render: () => (
    <Collapsible
      renderHeader={() => (
        <View
          style={{
            flexDirection: "row",
            gap: 12,
            padding: 12,
            backgroundColor: "#007AFF",
          }}
        >
          <Text style={{ fontSize: 16, color: "white" }}>⚡</Text>
          <Text style={{ fontSize: 16, fontWeight: "600", color: "white" }}>
            Styled Header
          </Text>
        </View>
      )}
    >
      <Text>Content with styled header</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const NestedContentLight: Story = {
  args: {
    title: "Nested Elements",
  },
  render: (args) => (
    <Collapsible {...args}>
      <View style={{ gap: 8 }}>
        <Text style={{ fontWeight: "bold" }}>Nested List:</Text>
        <View style={{ paddingLeft: 16, gap: 4 }}>
          <Text>• Item 1</Text>
          <Text>• Item 2</Text>
          <Text>• Item 3</Text>
        </View>
      </View>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const NestedContentDark: Story = {
  args: {
    title: "Nested Elements",
  },
  render: (args) => (
    <Collapsible {...args}>
      <View style={{ gap: 8 }}>
        <Text style={{ fontWeight: "bold" }}>Nested List:</Text>
        <View style={{ paddingLeft: 16, gap: 4 }}>
          <Text>• Item 1</Text>
          <Text>• Item 2</Text>
          <Text>• Item 3</Text>
        </View>
      </View>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const MultipleCollapsiblesLight: Story = {
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, gap: 8 }}>
        <Collapsible title="First Section">
          <Text>Content 1</Text>
        </Collapsible>
        <Collapsible title="Second Section">
          <Text>Content 2</Text>
        </Collapsible>
        <Collapsible title="Third Section">
          <Text>Content 3</Text>
        </Collapsible>
      </View>
    ),
    withLightTheme,
  ],
};

export const MultipleCollapsiblesDark: Story = {
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, gap: 8 }}>
        <Collapsible title="First Section">
          <Text>Content 1</Text>
        </Collapsible>
        <Collapsible title="Second Section">
          <Text>Content 2</Text>
        </Collapsible>
        <Collapsible title="Third Section">
          <Text>Content 3</Text>
        </Collapsible>
      </View>
    ),
    withDarkTheme,
  ],
};

export const InitiallyOpenLight: Story = {
  args: {
    isOpen: true,
    title: "Initially Expanded",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This starts open when rendered</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const InitiallyOpenDark: Story = {
  args: {
    isOpen: true,
    title: "Initially Expanded",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>This starts open when rendered</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const EmptyTitleLight: Story = {
  args: {
    title: "",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Collapsible with no title</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const EmptyTitleDark: Story = {
  args: {
    title: "",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Collapsible with no title</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const NoTitleLight: Story = {
  render: () => (
    <Collapsible>
      <Text>Uses default &quot;Toggle&quot; title</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const NoTitleDark: Story = {
  render: () => (
    <Collapsible>
      <Text>Uses default &quot;Toggle&quot; title</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const WithCustomStyleLight: Story = {
  args: {
    title: "Custom Styled",
    style: {
      borderWidth: 2,
      borderColor: "#007AFF",
      borderRadius: 8,
    },
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Content</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const WithCustomStyleDark: Story = {
  args: {
    title: "Custom Styled",
    style: {
      borderWidth: 2,
      borderColor: "#007AFF",
      borderRadius: 8,
    },
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Content</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const ComplexContentLight: Story = {
  args: {
    title: "Complex Layout",
  },
  render: (args) => (
    <Collapsible {...args}>
      <View>
        <View
          style={{
            flexDirection: "row",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <View
            style={{
              width: 50,
              height: 50,
              backgroundColor: "#E5E5EA",
              borderRadius: 4,
            }}
          />
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "bold" }}>Title</Text>
            <Text style={{ color: "#8E8E93" }}>Subtitle text here</Text>
          </View>
        </View>
        <Text>Additional paragraph with more information.</Text>
      </View>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const ComplexContentDark: Story = {
  args: {
    title: "Complex Layout",
  },
  render: (args) => (
    <Collapsible {...args}>
      <View>
        <View
          style={{
            flexDirection: "row",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <View
            style={{
              width: 50,
              height: 50,
              backgroundColor: "#E5E5EA",
              borderRadius: 4,
            }}
          />
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "bold" }}>Title</Text>
            <Text style={{ color: "#8E8E93" }}>Subtitle text here</Text>
          </View>
        </View>
        <Text>Additional paragraph with more information.</Text>
      </View>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const VeryFastAnimationLight: Story = {
  args: {
    title: "Very Fast (100ms)",
    animationDuration: 100,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Almost instant</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const VeryFastAnimationDark: Story = {
  args: {
    title: "Very Fast (100ms)",
    animationDuration: 100,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Almost instant</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const VerySlowAnimationLight: Story = {
  args: {
    title: "Very Slow (1000ms)",
    animationDuration: 1000,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Takes a full second</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const VerySlowAnimationDark: Story = {
  args: {
    title: "Very Slow (1000ms)",
    animationDuration: 1000,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Takes a full second</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const MinimalContentLight: Story = {
  args: {
    title: "Minimal",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>x</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const MinimalContentDark: Story = {
  args: {
    title: "Minimal",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>x</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const QuestionAndAnswerLight: Story = {
  args: {
    title: "What is a collapsible component?",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>
        A collapsible is a UI component that can expand and collapse to show or
        hide content, helping to conserve screen space.
      </Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const QuestionAndAnswerDark: Story = {
  args: {
    title: "What is a collapsible component?",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>
        A collapsible is a UI component that can expand and collapse to show or
        hide content, helping to conserve screen space.
      </Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const WithCallbackLight: Story = {
  args: {
    title: "With Callback",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Check console when toggling</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const WithCallbackDark: Story = {
  args: {
    title: "With Callback",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Check console when toggling</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const InstantAnimationLight: Story = {
  args: {
    title: "Instant Toggle",
    animationDuration: 0,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Opens and closes with no animation delay</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const InstantAnimationDark: Story = {
  args: {
    title: "Instant Toggle",
    animationDuration: 0,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Opens and closes with no animation delay</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const ControlledOpenLongContentLight: Story = {
  args: {
    title: "Controlled Open",
    isOpen: true,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>
        This is a long content block inside a controlled-open collapsible.
        It demonstrates how the component handles multi-line text that spans
        several lines and requires the height to be calculated accurately.
      </Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const ControlledOpenLongContentDark: Story = {
  args: {
    title: "Controlled Open",
    isOpen: true,
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>
        This is a long content block inside a controlled-open collapsible.
        It demonstrates how the component handles multi-line text that spans
        several lines and requires the height to be calculated accurately.
      </Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};

export const LongTitleControlledOpenLight: Story = {
  args: {
    isOpen: true,
    title: "Long Title That Wraps On Smaller Screens",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Expanded content visible with a long header title.</Text>
    </Collapsible>
  ),
  decorators: [withLightTheme],
};

export const LongTitleControlledOpenDark: Story = {
  args: {
    isOpen: true,
    title: "Long Title That Wraps On Smaller Screens",
  },
  render: (args) => (
    <Collapsible {...args}>
      <Text>Expanded content visible with a long header title.</Text>
    </Collapsible>
  ),
  decorators: [withDarkTheme],
};
