import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";
import type { AccordionItemType } from "./Accordion";
import { Accordion } from "./Accordion";

const sampleItems: AccordionItemType[] = [
  {
    title: "Section 1",
    content: <Text>Content for section 1</Text>,
  },
  {
    title: "Section 2",
    content: <Text>Content for section 2</Text>,
  },
  {
    title: "Section 3",
    content: <Text>Content for section 3</Text>,
  },
];

const twoItems: AccordionItemType[] = [
  {
    title: "Section 1",
    content: <Text>Content for section 1</Text>,
  },
  {
    title: "Section 2",
    content: <Text>Content for section 2</Text>,
  },
];

const meta = {
  title: "Accordion",
  component: Accordion,
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const SimpleVariantLight: Story = {
  args: {
    variant: "simple",
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const SimpleVariantDark: Story = {
  args: {
    variant: "simple",
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const BorderedVariantLight: Story = {
  args: {
    variant: "bordered",
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const BorderedVariantDark: Story = {
  args: {
    variant: "bordered",
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const FilledVariantLight: Story = {
  args: {
    variant: "filled",
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const FilledVariantDark: Story = {
  args: {
    variant: "filled",
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const SingleOpenLight: Story = {
  args: {
    allowMultiple: false,
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const SingleOpenDark: Story = {
  args: {
    allowMultiple: false,
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const MultipleOpenLight: Story = {
  args: {
    allowMultiple: true,
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const MultipleOpenDark: Story = {
  args: {
    allowMultiple: true,
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const DefaultOpenLight: Story = {
  args: {
    defaultOpenIndexes: [0],
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const DefaultOpenDark: Story = {
  args: {
    defaultOpenIndexes: [0],
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const MultipleDefaultOpenLight: Story = {
  args: {
    allowMultiple: true,
    defaultOpenIndexes: [0, 2],
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const MultipleDefaultOpenDark: Story = {
  args: {
    allowMultiple: true,
    defaultOpenIndexes: [0, 2],
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const WithDisabledItemLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Enabled Section 1", content: <Text>Content 1</Text> },
        {
          title: "Disabled Section 2",
          content: <Text>Content 2</Text>,
          disabled: true,
        },
        { title: "Enabled Section 3", content: <Text>Content 3</Text> },
      ]}
    />
  ),
};

export const WithDisabledItemDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Enabled Section 1", content: <Text>Content 1</Text> },
        {
          title: "Disabled Section 2",
          content: <Text>Content 2</Text>,
          disabled: true,
        },
        { title: "Enabled Section 3", content: <Text>Content 3</Text> },
      ]}
    />
  ),
};

export const TwoItemsLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={twoItems} />,
};

export const TwoItemsDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={twoItems} />,
};

export const FiveItemsLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Section 1", content: <Text>Content 1</Text> },
        { title: "Section 2", content: <Text>Content 2</Text> },
        { title: "Section 3", content: <Text>Content 3</Text> },
        { title: "Section 4", content: <Text>Content 4</Text> },
        { title: "Section 5", content: <Text>Content 5</Text> },
      ]}
    />
  ),
};

export const FiveItemsDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Section 1", content: <Text>Content 1</Text> },
        { title: "Section 2", content: <Text>Content 2</Text> },
        { title: "Section 3", content: <Text>Content 3</Text> },
        { title: "Section 4", content: <Text>Content 4</Text> },
        { title: "Section 5", content: <Text>Content 5</Text> },
      ]}
    />
  ),
};

export const LongTitlesLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "This is a very long title that might wrap to multiple lines",
          content: <Text>Content 1</Text>,
        },
        {
          title: "Another extremely long title to test the wrapping behavior",
          content: <Text>Content 2</Text>,
        },
        {
          title: "Short",
          content: <Text>Content 3</Text>,
        },
      ]}
    />
  ),
};

export const LongTitlesDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "This is a very long title that might wrap to multiple lines",
          content: <Text>Content 1</Text>,
        },
        {
          title: "Another extremely long title to test the wrapping behavior",
          content: <Text>Content 2</Text>,
        },
        {
          title: "Short",
          content: <Text>Content 3</Text>,
        },
      ]}
    />
  ),
};

export const LongContentLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "Section 1",
          content: (
            <Text>
              This is a very long content that contains multiple paragraphs and
              should demonstrate how the accordion handles large amounts of
              text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Text>
          ),
        },
        {
          title: "Section 2",
          content: <Text>Short content</Text>,
        },
      ]}
    />
  ),
};

export const LongContentDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "Section 1",
          content: (
            <Text>
              This is a very long content that contains multiple paragraphs and
              should demonstrate how the accordion handles large amounts of
              text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Text>
          ),
        },
        {
          title: "Section 2",
          content: <Text>Short content</Text>,
        },
      ]}
    />
  ),
};

export const RichContentLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "Section with Rich Content",
          content: (
            <View style={{ gap: 8 }}>
              <Text style={{ fontWeight: "bold" }}>Bold text</Text>
              <Text>Regular paragraph with some information.</Text>
              <Text style={{ fontStyle: "italic" }}>Italic text</Text>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const RichContentDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "Section with Rich Content",
          content: (
            <View style={{ gap: 8 }}>
              <Text style={{ fontWeight: "bold" }}>Bold text</Text>
              <Text>Regular paragraph with some information.</Text>
              <Text style={{ fontStyle: "italic" }}>Italic text</Text>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const BorderedWithMultipleLight: Story = {
  args: {
    variant: "bordered",
    allowMultiple: true,
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const BorderedWithMultipleDark: Story = {
  args: {
    variant: "bordered",
    allowMultiple: true,
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const FilledWithMultipleLight: Story = {
  args: {
    variant: "filled",
    allowMultiple: true,
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const FilledWithMultipleDark: Story = {
  args: {
    variant: "filled",
    allowMultiple: true,
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const BorderedDefaultOpenLight: Story = {
  args: {
    variant: "bordered",
    defaultOpenIndexes: [1],
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const BorderedDefaultOpenDark: Story = {
  args: {
    variant: "bordered",
    defaultOpenIndexes: [1],
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const FilledDefaultOpenLight: Story = {
  args: {
    variant: "filled",
    defaultOpenIndexes: [0, 2],
    allowMultiple: true,
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const FilledDefaultOpenDark: Story = {
  args: {
    variant: "filled",
    defaultOpenIndexes: [0, 2],
    allowMultiple: true,
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const AllDisabledLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={sampleItems.map((item) => ({ ...item, disabled: true }))}
    />
  ),
};

export const AllDisabledDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={sampleItems.map((item) => ({ ...item, disabled: true }))}
    />
  ),
};

export const SingleItemLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[{ title: "Only Item", content: <Text>Only content</Text> }]}
    />
  ),
};

export const SingleItemDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[{ title: "Only Item", content: <Text>Only content</Text> }]}
    />
  ),
};

export const EmptyContentLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Section 1", content: <View /> },
        { title: "Section 2", content: <View /> },
      ]}
    />
  ),
};

export const EmptyContentDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Section 1", content: <View /> },
        { title: "Section 2", content: <View /> },
      ]}
    />
  ),
};

export const MixedContentLengthLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Short", content: <Text>Brief</Text> },
        {
          title: "Medium",
          content: <Text>This is a medium length content section.</Text>,
        },
        {
          title: "Long",
          content: (
            <Text>
              This is a very long content section with multiple sentences and
              paragraphs that demonstrates how the accordion handles varying
              content lengths within the same component instance.
            </Text>
          ),
        },
      ]}
    />
  ),
};

export const MixedContentLengthDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Short", content: <Text>Brief</Text> },
        {
          title: "Medium",
          content: <Text>This is a medium length content section.</Text>,
        },
        {
          title: "Long",
          content: (
            <Text>
              This is a very long content section with multiple sentences and
              paragraphs that demonstrates how the accordion handles varying
              content lengths within the same component instance.
            </Text>
          ),
        },
      ]}
    />
  ),
};

export const CustomSpacingLight: Story = {
  args: {
    style: { gap: 16 },
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const CustomSpacingDark: Story = {
  args: {
    style: { gap: 16 },
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const NestedContentLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "Parent Section",
          content: (
            <View style={{ gap: 8 }}>
              <Text>This section contains nested elements:</Text>
              <View style={{ paddingLeft: 16, gap: 4 }}>
                <Text>• Bullet point 1</Text>
                <Text>• Bullet point 2</Text>
                <Text>• Bullet point 3</Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const NestedContentDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "Parent Section",
          content: (
            <View style={{ gap: 8 }}>
              <Text>This section contains nested elements:</Text>
              <View style={{ paddingLeft: 16, gap: 4 }}>
                <Text>• Bullet point 1</Text>
                <Text>• Bullet point 2</Text>
                <Text>• Bullet point 3</Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const NumericTitlesLight: Story = {
  args: {},
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "1. First Item", content: <Text>Content 1</Text> },
        { title: "2. Second Item", content: <Text>Content 2</Text> },
        { title: "3. Third Item", content: <Text>Content 3</Text> },
      ]}
    />
  ),
};

export const NumericTitlesDark: Story = {
  args: {},
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "1. First Item", content: <Text>Content 1</Text> },
        { title: "2. Second Item", content: <Text>Content 2</Text> },
        { title: "3. Third Item", content: <Text>Content 3</Text> },
      ]}
    />
  ),
};

export const QuestionStyleLight: Story = {
  args: {
    variant: "bordered",
  },
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "What is an accordion?",
          content: (
            <Text>
              An accordion is a vertically stacked list of items that can expand
              and collapse.
            </Text>
          ),
        },
        {
          title: "How do I use it?",
          content: <Text>Click on any section to expand or collapse it.</Text>,
        },
        {
          title: "Can multiple sections be open?",
          content: <Text>Yes, if the allowMultiple prop is set to true.</Text>,
        },
      ]}
    />
  ),
};

export const QuestionStyleDark: Story = {
  args: {
    variant: "bordered",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "What is an accordion?",
          content: (
            <Text>
              An accordion is a vertically stacked list of items that can expand
              and collapse.
            </Text>
          ),
        },
        {
          title: "How do I use it?",
          content: <Text>Click on any section to expand or collapse it.</Text>,
        },
        {
          title: "Can multiple sections be open?",
          content: <Text>Yes, if the allowMultiple prop is set to true.</Text>,
        },
      ]}
    />
  ),
};

export const SimpleAllOpenLight: Story = {
  args: {
    variant: "simple",
    allowMultiple: true,
    defaultOpenIndexes: [0, 1, 2],
  },
  decorators: [withLightTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const SimpleAllOpenDark: Story = {
  args: {
    variant: "simple",
    allowMultiple: true,
    defaultOpenIndexes: [0, 1, 2],
  },
  decorators: [withDarkTheme],
  render: (args) => <Accordion {...args} items={sampleItems} />,
};

export const FilledSingleItemLight: Story = {
  args: { variant: "filled" },
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "Single Section",
          content: <Text>Content for single section</Text>,
        },
      ]}
    />
  ),
};

export const FilledSingleItemDark: Story = {
  args: { variant: "filled" },
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "Single Section",
          content: <Text>Content for single section</Text>,
        },
      ]}
    />
  ),
};

export const BorderedAllDisabledLight: Story = {
  args: { variant: "bordered" },
  decorators: [withLightTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Section 1", content: <Text>Content 1</Text>, disabled: true },
        { title: "Section 2", content: <Text>Content 2</Text>, disabled: true },
        { title: "Section 3", content: <Text>Content 3</Text>, disabled: true },
      ]}
    />
  ),
};

export const BorderedAllDisabledDark: Story = {
  args: { variant: "bordered" },
  decorators: [withDarkTheme],
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Section 1", content: <Text>Content 1</Text>, disabled: true },
        { title: "Section 2", content: <Text>Content 2</Text>, disabled: true },
        { title: "Section 3", content: <Text>Content 3</Text>, disabled: true },
      ]}
    />
  ),
};

export const SimpleWithMultipleLight: Story = {
  args: {
    variant: "simple",
    allowMultiple: true,
  },
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Section 1", content: <Text>Content 1</Text> },
        { title: "Section 2", content: <Text>Content 2</Text>, disabled: true },
        { title: "Section 3", content: <Text>Content 3</Text>, disabled: true },
        { title: "Section 4", content: <Text>Content 4</Text>, disabled: true },
        { title: "Section 5", content: <Text>Content 5</Text>, disabled: true },
        { title: "Section 6", content: <Text>Content 6</Text>, disabled: true },
        { title: "Section 7", content: <Text>Content 7</Text>, disabled: true },
        { title: "Section 8", content: <Text>Content 8</Text>, disabled: true },
        { title: "Section 9", content: <Text>Content 9</Text>, disabled: true },
      ]}
    />
  ),
  decorators: [withLightTheme],
};

export const SimpleWithMultipleDark: Story = {
  args: {
    variant: "simple",
    allowMultiple: true,
  },
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Section 1", content: <Text>Content 1</Text> },
        { title: "Section 2", content: <Text>Content 2</Text>, disabled: true },
        { title: "Section 3", content: <Text>Content 3</Text>, disabled: true },
        { title: "Section 4", content: <Text>Content 4</Text>, disabled: true },
        { title: "Section 5", content: <Text>Content 5</Text>, disabled: true },
        { title: "Section 6", content: <Text>Content 6</Text>, disabled: true },
        { title: "Section 7", content: <Text>Content 7</Text>, disabled: true },
        { title: "Section 8", content: <Text>Content 8</Text>, disabled: true },
        { title: "Section 9", content: <Text>Content 9</Text>, disabled: true },
      ]}
    />
  ),
  decorators: [withDarkTheme],
};
