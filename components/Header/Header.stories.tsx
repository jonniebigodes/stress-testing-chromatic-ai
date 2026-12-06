import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { Header } from "./Header";

const meta = {
  title: "Header",
  component: Header,
  args: {
    onLogin: fn(),
    onLogout: fn(),
    onCreateAccount: fn(),
  },
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

// Theme variants
export const LoggedInLight: Story = {
  args: {
    user: {
      name: "Jane Doe",
    },
  },
  decorators: [withLightTheme],
};

export const LoggedInDark: Story = {
  args: {
    user: {
      name: "Jane Doe",
    },
  },
  decorators: [withDarkTheme],
};

export const LoggedOutLight: Story = {
  decorators: [withLightTheme],
};

export const LoggedOutDark: Story = {
  decorators: [withDarkTheme],
};

export const LoggedInShortNameLight: Story = {
  args: {
    user: { name: "Jo" },
  },
  decorators: [withLightTheme],
};

export const LoggedInShortNameDark: Story = {
  args: {
    user: { name: "Jo" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInLongNameLight: Story = {
  args: {
    user: { name: "Christopher Alexander Montgomery" },
  },
  decorators: [withLightTheme],
};

export const LoggedInLongNameDark: Story = {
  args: {
    user: { name: "Christopher Alexander Montgomery" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInVeryLongNameLight: Story = {
  args: {
    user: {
      name: "Alexander Bartholomew Christopher Davidson Extraordinaire",
    },
  },
  decorators: [withLightTheme],
};

export const LoggedInVeryLongNameDark: Story = {
  args: {
    user: {
      name: "Alexander Bartholomew Christopher Davidson Extraordinaire",
    },
  },
  decorators: [withDarkTheme],
};

export const LoggedInSingleCharacterLight: Story = {
  args: {
    user: { name: "X" },
  },
  decorators: [withLightTheme],
};

export const LoggedInSingleCharacterDark: Story = {
  args: {
    user: { name: "X" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInWithEmojiLight: Story = {
  args: {
    user: { name: "Jane Doe 🎉" },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithEmojiDark: Story = {
  args: {
    user: { name: "Jane Doe 🎉" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInWithNumbersLight: Story = {
  args: {
    user: { name: "User123" },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithNumbersDark: Story = {
  args: {
    user: { name: "User123" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInAllCapsLight: Story = {
  args: {
    user: { name: "JOHN SMITH" },
  },
  decorators: [withLightTheme],
};

export const LoggedInAllCapsDark: Story = {
  args: {
    user: { name: "JOHN SMITH" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInLowercaseLight: Story = {
  args: {
    user: { name: "jane smith" },
  },
  decorators: [withLightTheme],
};

export const LoggedInLowercaseDark: Story = {
  args: {
    user: { name: "jane smith" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInWithSpecialCharsLight: Story = {
  args: {
    user: { name: "O'Brien-MacDonald" },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithSpecialCharsDark: Story = {
  args: {
    user: { name: "O'Brien-MacDonald" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInWithUnicodeLight: Story = {
  args: {
    user: { name: "José García" },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithUnicodeDark: Story = {
  args: {
    user: { name: "José García" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInAsianCharactersLight: Story = {
  args: {
    user: { name: "田中太郎" },
  },
  decorators: [withLightTheme],
};

export const LoggedInAsianCharactersDark: Story = {
  args: {
    user: { name: "田中太郎" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInArabicCharactersLight: Story = {
  args: {
    user: { name: "محمد أحمد" },
  },
  decorators: [withLightTheme],
};

export const LoggedInArabicCharactersDark: Story = {
  args: {
    user: { name: "محمد أحمد" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInCyrillicCharactersLight: Story = {
  args: {
    user: { name: "Иван Петров" },
  },
  decorators: [withLightTheme],
};

export const LoggedInCyrillicCharactersDark: Story = {
  args: {
    user: { name: "Иван Петров" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInMixedScriptsLight: Story = {
  args: {
    user: { name: "User用户123" },
  },
  decorators: [withLightTheme],
};

export const LoggedInMixedScriptsDark: Story = {
  args: {
    user: { name: "User用户123" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInNumericOnlyLight: Story = {
  args: {
    user: { name: "12345" },
  },
  decorators: [withLightTheme],
};

export const LoggedInNumericOnlyDark: Story = {
  args: {
    user: { name: "12345" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInWithDotsLight: Story = {
  args: {
    user: { name: "Dr. Jane M. Smith Ph.D." },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithDotsDark: Story = {
  args: {
    user: { name: "Dr. Jane M. Smith Ph.D." },
  },
  decorators: [withDarkTheme],
};

export const LoggedInCompanyNameLight: Story = {
  args: {
    user: { name: "Acme Corp" },
  },
  decorators: [withLightTheme],
};

export const LoggedInCompanyNameDark: Story = {
  args: {
    user: { name: "Acme Corp" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInEmailStyleLight: Story = {
  args: {
    user: { name: "user@example.com" },
  },
  decorators: [withLightTheme],
};

export const LoggedInEmailStyleDark: Story = {
  args: {
    user: { name: "user@example.com" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInWithParenthesesLight: Story = {
  args: {
    user: { name: "Jane (Admin)" },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithParenthesesDark: Story = {
  args: {
    user: { name: "Jane (Admin)" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInMultipleEmojisLight: Story = {
  args: {
    user: { name: "🎨 Designer 🚀" },
  },
  decorators: [withLightTheme],
};

export const LoggedInMultipleEmojisDark: Story = {
  args: {
    user: { name: "🎨 Designer 🚀" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInTrailingSpacesLight: Story = {
  args: {
    user: { name: "Jane Doe   " },
  },
  decorators: [withLightTheme],
};

export const LoggedInTrailingSpacesDark: Story = {
  args: {
    user: { name: "Jane Doe   " },
  },
  decorators: [withDarkTheme],
};

export const LoggedInLeadingSpacesLight: Story = {
  args: {
    user: { name: "   Jane Doe" },
  },
  decorators: [withLightTheme],
};

export const LoggedInLeadingSpacesDark: Story = {
  args: {
    user: { name: "   Jane Doe" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInMixedCaseLight: Story = {
  args: {
    user: { name: "jAnE dOe" },
  },
  decorators: [withLightTheme],
};

export const LoggedInMixedCaseDark: Story = {
  args: {
    user: { name: "jAnE dOe" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInWithBracketsLight: Story = {
  args: {
    user: { name: "Jane [Admin]" },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithBracketsDark: Story = {
  args: {
    user: { name: "Jane [Admin]" },
  },
  decorators: [withDarkTheme],
};

export const LoggedInWithPipeLight: Story = {
  args: {
    user: { name: "Dev | Ops Team" },
  },
  decorators: [withLightTheme],
};

export const LoggedInWithPipeDark: Story = {
  args: {
    user: { name: "Dev | Ops Team" },
  },
  decorators: [withDarkTheme],
};
