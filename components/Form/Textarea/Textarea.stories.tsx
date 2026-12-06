import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Textarea } from "./Textarea";

const meta = {
  title: "Form/Textarea",
  component: Textarea,
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    placeholder: "Enter text...",
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    placeholder: "Enter text...",
  },
  decorators: [withDarkTheme],
};

export const WithValueLight: Story = {
  args: {
    value: "This is some default text in the textarea.",
  },
  decorators: [withLightTheme],
};

export const WithValueDark: Story = {
  args: {
    value: "This is some default text in the textarea.",
  },
  decorators: [withDarkTheme],
};

export const LongValueLight: Story = {
  args: {
    value:
      "This is a much longer text that spans multiple lines to demonstrate how the textarea handles longer content. It should wrap properly and show all the text within the component.",
  },
  decorators: [withLightTheme],
};

export const LongValueDark: Story = {
  args: {
    value:
      "This is a much longer text that spans multiple lines to demonstrate how the textarea handles longer content. It should wrap properly and show all the text within the component.",
  },
  decorators: [withDarkTheme],
};

export const WithPlaceholderLight: Story = {
  args: {
    placeholder: "Tell us your story...",
  },
  decorators: [withLightTheme],
};

export const WithPlaceholderDark: Story = {
  args: {
    placeholder: "Tell us your story...",
  },
  decorators: [withDarkTheme],
};

export const LongPlaceholderLight: Story = {
  args: {
    placeholder:
      "Please provide a detailed description of your issue including any error messages you received",
  },
  decorators: [withLightTheme],
};

export const LongPlaceholderDark: Story = {
  args: {
    placeholder:
      "Please provide a detailed description of your issue including any error messages you received",
  },
  decorators: [withDarkTheme],
};

export const ErrorLight: Story = {
  args: {
    placeholder: "Enter text...",
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    placeholder: "Enter text...",
    error: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorWithValueLight: Story = {
  args: {
    value: "Invalid content",
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorWithValueDark: Story = {
  args: {
    value: "Invalid content",
    error: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    placeholder: "This is disabled",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    placeholder: "This is disabled",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithValueLight: Story = {
  args: {
    value: "This textarea is disabled and cannot be edited",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledWithValueDark: Story = {
  args: {
    value: "This textarea is disabled and cannot be edited",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const TwoRowsLight: Story = {
  args: {
    placeholder: "Two rows",
    rows: 2,
  },
  decorators: [withLightTheme],
};

export const TwoRowsDark: Story = {
  args: {
    placeholder: "Two rows",
    rows: 2,
  },
  decorators: [withDarkTheme],
};

export const FourRowsLight: Story = {
  args: {
    placeholder: "Four rows (default)",
    rows: 4,
  },
  decorators: [withLightTheme],
};

export const FourRowsDark: Story = {
  args: {
    placeholder: "Four rows (default)",
    rows: 4,
  },
  decorators: [withDarkTheme],
};

export const EightRowsLight: Story = {
  args: {
    placeholder: "Eight rows",
    rows: 8,
  },
  decorators: [withLightTheme],
};

export const EightRowsDark: Story = {
  args: {
    placeholder: "Eight rows",
    rows: 8,
  },
  decorators: [withDarkTheme],
};

export const WithMaxLengthLight: Story = {
  args: {
    placeholder: "Max 100 characters",
    maxLength: 100,
  },
  decorators: [withLightTheme],
};

export const WithMaxLengthDark: Story = {
  args: {
    placeholder: "Max 100 characters",
    maxLength: 100,
  },
  decorators: [withDarkTheme],
};

export const WithCounterLight: Story = {
  args: {
    placeholder: "Type something...",
    showCounter: true,
  },
  decorators: [withLightTheme],
};

export const WithCounterDark: Story = {
  args: {
    placeholder: "Type something...",
    showCounter: true,
  },
  decorators: [withDarkTheme],
};

export const WithCounterAndMaxLight: Story = {
  args: {
    placeholder: "Max 200 characters",
    maxLength: 200,
    showCounter: true,
  },
  decorators: [withLightTheme],
};

export const WithCounterAndMaxDark: Story = {
  args: {
    placeholder: "Max 200 characters",
    maxLength: 200,
    showCounter: true,
  },
  decorators: [withDarkTheme],
};

export const CounterWithValueLight: Story = {
  args: {
    value: "This text has a counter",
    showCounter: true,
  },
  decorators: [withLightTheme],
};

export const CounterWithValueDark: Story = {
  args: {
    value: "This text has a counter",
    showCounter: true,
  },
  decorators: [withDarkTheme],
};

export const NearMaxLengthLight: Story = {
  args: {
    value:
      "This text is very close to the maximum length allowed in this textarea component and should show it clearly",
    maxLength: 100,
    showCounter: true,
  },
  decorators: [withLightTheme],
};

export const NearMaxLengthDark: Story = {
  args: {
    value:
      "This text is very close to the maximum length allowed in this textarea component and should show it clearly",
    maxLength: 100,
    showCounter: true,
  },
  decorators: [withDarkTheme],
};

export const SmallWithCounterLight: Story = {
  args: {
    placeholder: "Small textarea",
    rows: 2,
    maxLength: 50,
    showCounter: true,
  },
  decorators: [withLightTheme],
};

export const SmallWithCounterDark: Story = {
  args: {
    placeholder: "Small textarea",
    rows: 2,
    maxLength: 50,
    showCounter: true,
  },
  decorators: [withDarkTheme],
};

export const LargeWithCounterLight: Story = {
  args: {
    placeholder: "Large textarea",
    rows: 8,
    maxLength: 500,
    showCounter: true,
  },
  decorators: [withLightTheme],
};

export const LargeWithCounterDark: Story = {
  args: {
    placeholder: "Large textarea",
    rows: 8,
    maxLength: 500,
    showCounter: true,
  },
  decorators: [withDarkTheme],
};

export const MultipleTextareasLight: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <Textarea placeholder="First textarea" rows={3} />
      <Textarea placeholder="Second textarea" rows={3} />
      <Textarea placeholder="Third textarea" rows={3} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const MultipleTextareasDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Textarea placeholder="First textarea" rows={3} />
      <Textarea placeholder="Second textarea" rows={3} />
      <Textarea placeholder="Third textarea" rows={3} />
    </View>
  ),
};

export const AllStatesLight: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <Textarea placeholder="Normal" />
      <Textarea placeholder="With value" value="Some text" />
      <Textarea placeholder="Error state" error />
      <Textarea placeholder="Disabled" disabled />
      <Textarea placeholder="With counter" showCounter />
    </View>
  ),
  decorators: [withLightTheme],
};

export const AllStatesDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Textarea placeholder="Normal" />
      <Textarea placeholder="With value" value="Some text" />
      <Textarea placeholder="Error state" error />
      <Textarea placeholder="Disabled" disabled />
      <Textarea placeholder="With counter" showCounter />
    </View>
  ),
};

export const DifferentSizesLight: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <Textarea placeholder="2 rows" rows={2} />
      <Textarea placeholder="4 rows" rows={4} />
      <Textarea placeholder="6 rows" rows={6} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const DifferentSizesDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Textarea placeholder="2 rows" rows={2} />
      <Textarea placeholder="4 rows" rows={4} />
      <Textarea placeholder="6 rows" rows={6} />
    </View>
  ),
};

export const FormExampleLight: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <Textarea placeholder="Subject" rows={1} maxLength={100} showCounter />
      <Textarea placeholder="Message" rows={6} maxLength={500} showCounter />
    </View>
  ),
  decorators: [withLightTheme],
};

export const FormExampleDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Textarea placeholder="Subject" rows={1} maxLength={100} showCounter />
      <Textarea placeholder="Message" rows={6} maxLength={500} showCounter />
    </View>
  ),
};

export const CommentBoxLight: Story = {
  args: {
    placeholder: "Add a comment...",
    rows: 3,
    maxLength: 280,
    showCounter: true,
  },
  decorators: [withLightTheme],
};

export const CommentBoxDark: Story = {
  args: {
    placeholder: "Add a comment...",
    rows: 3,
    maxLength: 280,
    showCounter: true,
  },
  decorators: [withDarkTheme],
};

export const FeedbackFormLight: Story = {
  args: {
    placeholder:
      "Please share your feedback with us. What did you like? What could be improved?",
    rows: 6,
    maxLength: 1000,
    showCounter: true,
  },
  decorators: [withLightTheme],
};

export const FeedbackFormDark: Story = {
  args: {
    placeholder:
      "Please share your feedback with us. What did you like? What could be improved?",
    rows: 6,
    maxLength: 1000,
    showCounter: true,
  },
  decorators: [withDarkTheme],
};

export const MinimalRowsLight: Story = {
  args: {
    placeholder: "One liner",
    rows: 1,
  },
  decorators: [withLightTheme],
};

export const MinimalRowsDark: Story = {
  args: {
    placeholder: "One liner",
    rows: 1,
  },
  decorators: [withDarkTheme],
};

export const LargeDisabledLight: Story = {
  args: {
    placeholder: "Disabled textarea",
    rows: 6,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const LargeDisabledDark: Story = {
  args: {
    placeholder: "Disabled textarea",
    rows: 6,
    disabled: true,
  },
  decorators: [withDarkTheme],
};
