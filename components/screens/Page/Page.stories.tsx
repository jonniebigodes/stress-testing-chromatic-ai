import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { Page } from "./Page";

const meta = {
  title: "Screens/Page",
  component: Page,
  args: {
    onLogin: fn(),
    onLogout: fn(),
    onCreateAccount: fn(),
  },
} satisfies Meta<typeof Page>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const LoggedOutLight: Story = {
  decorators: [withLightTheme],
};

export const LoggedOutDark: Story = {
  decorators: [withDarkTheme],
};

export const LoggedInLight: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [withLightTheme],
};

export const LoggedInDark: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInShortNameLight: Story = {
  args: { user: { name: "Jo" } },
  decorators: [withLightTheme],
};

export const LoggedInShortNameDark: Story = {
  args: {
    user: { name: "Jo" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInLongNameLight: Story = {
  args: { user: { name: "Alexandra Bartholomew-Henderson" } },
  decorators: [withLightTheme],
};

export const LoggedInLongNameDark: Story = {
  args: {
    user: { name: "Alexandra Bartholomew-Henderson" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInWithEmojiLight: Story = {
  args: { user: { name: "Jane 🎉" } },
  decorators: [withLightTheme],
};

export const LoggedInWithEmojiDark: Story = {
  args: {
    user: { name: "Jane 🎉" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInUnicodeLight: Story = {
  args: { user: { name: "Ségolène Müller" } },
  decorators: [withLightTheme],
};

export const LoggedInUnicodeDark: Story = {
  args: {
    user: { name: "Ségolène Müller" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInNumericOnlyLight: Story = {
  args: { user: { name: "User 42" } },
  decorators: [withLightTheme],
};

export const LoggedInNumericOnlyDark: Story = {
  args: {
    user: { name: "User 42" },
  },
  decorators: [withDarkTheme],
};

export const WithAllCallbacksLight: Story = {
  decorators: [withLightTheme],
};

export const WithAllCallbacksDark: Story = {
  decorators: [withDarkTheme],
};

export const WithNoCallbacksLight: Story = {
  decorators: [withLightTheme],
};

export const WithNoCallbacksDark: Story = {
  decorators: [withDarkTheme],
};

export const LoggedInWithCallbacksLight: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithCallbacksDark: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: (args) => (
    <View style={{ width: 320 }}>
      <Page {...args} />
    </View>
  ),
  args: { user: { name: "Jane Doe" } },
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320 }}>
      <Page {...args} />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: (args) => (
    <View style={{ width: 600 }}>
      <Page {...args} />
    </View>
  ),
  args: { user: { name: "Jane Doe" } },
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  args: {
    user: { name: "Jane Doe" },
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 600 }}>
      <Page {...args} />
    </View>
  ),
};

export const NarrowLoggedOutLight: Story = {
  render: () => (
    <View style={{ width: 320 }}>
      <Page />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowLoggedOutDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320 }}>
      <Page />
    </View>
  ),
};

export const WideLoggedOutLight: Story = {
  render: () => (
    <View style={{ width: 600 }}>
      <Page />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideLoggedOutDark: Story = {
  decorators: [withDarkTheme],
};

export const UserNameAllCapsLight: Story = {
  args: { user: { name: "JANE DOE" } },
  decorators: [withLightTheme],
};

export const UserNameAllCapsDark: Story = {
  args: {
    user: { name: "JANE DOE" },
  },
  decorators: [withDarkTheme],
};

export const UserNameLowercaseLight: Story = {
  args: { user: { name: "jane doe" } },
  decorators: [withLightTheme],
};

export const UserNameLowercaseDark: Story = {
  args: {
    user: { name: "jane doe" },
  },
  decorators: [withDarkTheme],
};

export const UserNameSpecialCharsLight: Story = {
  args: { user: { name: "O'Brien-Smith" } },
  decorators: [withLightTheme],
};

export const UserNameSpecialCharsDark: Story = {
  args: {
    user: { name: "O'Brien-Smith" },
  },
  decorators: [withDarkTheme],
};

export const UserNameArabicLight: Story = {
  args: { user: { name: "محمد علي" } },
  decorators: [withLightTheme],
};

export const UserNameArabicDark: Story = {
  args: {
    user: { name: "محمد علي" },
  },
  decorators: [withDarkTheme],
};

export const UserNameCyrillicLight: Story = {
  args: { user: { name: "Иван Петров" } },
  decorators: [withLightTheme],
};

export const UserNameCyrillicDark: Story = {
  args: {
    user: { name: "Иван Петров" },
  },
  decorators: [withDarkTheme],
};

export const UserNameAsianLight: Story = {
  args: { user: { name: "田中 太郎" } },
  decorators: [withLightTheme],
};

export const UserNameAsianDark: Story = {
  args: {
    user: { name: "田中 太郎" },
  },
  decorators: [withDarkTheme],
};

export const UserNameWithParenthesesLight: Story = {
  args: { user: { name: "Jane Doe (Admin)" } },
  decorators: [withLightTheme],
};

export const UserNameWithParenthesesDark: Story = {
  args: {
    user: { name: "Jane Doe (Admin)" },
  },
  decorators: [withDarkTheme],
};

export const UserNameSingleWordLight: Story = {
  args: { user: { name: "Madonna" } },
  decorators: [withLightTheme],
};

export const UserNameSingleWordDark: Story = {
  args: {
    user: { name: "Madonna" },
  },
  decorators: [withDarkTheme],
};

export const UserNameNumbersLight: Story = {
  args: { user: { name: "Agent007" } },
  decorators: [withLightTheme],
};

export const UserNameNumbersDark: Story = {
  args: {
    user: { name: "Agent007" },
  },
  decorators: [withDarkTheme],
};

export const UserNameTrailingSpacesLight: Story = {
  args: { user: { name: "  Jane  " } },
  decorators: [withLightTheme],
};

export const UserNameTrailingSpacesDark: Story = {
  args: {
    user: { name: "  Jane  " },
  },
  decorators: [withDarkTheme],
};

export const NarrowLoggedInEmojiNameLight: Story = {
  args: { user: { name: "Sam 🌟" } },
  render: (args) => (
    <View style={{ width: 320 }}>
      <Page {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowLoggedInEmojiNameDark: Story = {
  args: { user: { name: "Sam 🌟" } },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320 }}>
      <Page {...args} />
    </View>
  ),
};

export const WideLoggedInUnicodeNameLight: Story = {
  args: { user: { name: "Björn Ångström" } },
  render: (args) => (
    <View style={{ width: 600 }}>
      <Page {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideLoggedInUnicodeNameDark: Story = {
  args: { user: { name: "Björn Ångström" } },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 600 }}>
      <Page {...args} />
    </View>
  ),
};

export const LoggedInArabicNameLight: Story = {
  args: {
    user: { name: "محمد أحمد" },
  },
  decorators: [withLightTheme],
};

export const LoggedInArabicNameDark: Story = {
  args: {
    user: { name: "محمد أحمد" },
  },
  decorators: [withDarkTheme],
};
