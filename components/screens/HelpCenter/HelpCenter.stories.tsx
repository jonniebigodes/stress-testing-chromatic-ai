import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { HelpCenter } from "./HelpCenter";
import {
  articlesWithoutBadgesStory,
  articleWithLongTitle,
  SampleCategories,
  ShortFaqsData,
  sampleArticlesData,
  sampleFaqsData,
} from "./SampleHelpCenterData";

const meta = {
  title: "Screens/HelpCenter",
  component: HelpCenter,
} satisfies Meta<typeof HelpCenter>;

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

export const EmptyFaqsLight: Story = {
  args: { faqs: [] },
  decorators: [withLightTheme],
};

export const EmptyFaqsDark: Story = {
  args: {
    faqs: [],
  },
  decorators: [withDarkTheme],
};

export const EmptyArticlesLight: Story = {
  args: { articles: [] },
  decorators: [withLightTheme],
};

export const EmptyArticlesDark: Story = {
  args: {
    articles: [],
  },
  decorators: [withDarkTheme],
};

export const EmptyAllLight: Story = {
  args: { faqs: [], articles: [] },
  decorators: [withLightTheme],
};

export const EmptyAllDark: Story = {
  args: {
    faqs: [],
    articles: [],
  },
  decorators: [withDarkTheme],
};

export const SearchPrepopulatedLight: Story = {
  args: { searchQuery: "password" },
  decorators: [withLightTheme],
};

export const SearchPrepopulatedDark: Story = {
  args: {
    searchQuery: "password",
  },
  decorators: [withDarkTheme],
};

export const SearchEmptyLight: Story = {
  args: { searchQuery: "" },
  decorators: [withLightTheme],
};

export const SearchEmptyDark: Story = {
  args: {
    searchQuery: "",
  },
  decorators: [withDarkTheme],
};

export const SearchLongQueryLight: Story = {
  args: {
    searchQuery:
      "how do I update my billing information and payment method for subscriptions",
  },
  decorators: [withLightTheme],
};

export const SearchLongQueryDark: Story = {
  args: {
    searchQuery:
      "how do I update my billing information and payment method for subscriptions",
  },
  decorators: [withDarkTheme],
};

export const AllCategoryLight: Story = {
  args: { activeCategory: "all" },
  decorators: [withLightTheme],
};

export const AllCategoryDark: Story = {
  args: {
    activeCategory: "all",
  },
  decorators: [withDarkTheme],
};

export const AccountCategoryLight: Story = {
  args: { activeCategory: "account" },
  decorators: [withLightTheme],
};

export const AccountCategoryDark: Story = {
  args: {
    activeCategory: "account",
  },
  decorators: [withDarkTheme],
};

export const BillingCategoryLight: Story = {
  args: { activeCategory: "billing" },
  decorators: [withLightTheme],
};

export const BillingCategoryDark: Story = {
  args: {
    activeCategory: "billing",
  },
  decorators: [withDarkTheme],
};

export const OrdersCategoryLight: Story = {
  args: { activeCategory: "orders" },
  decorators: [withLightTheme],
};

export const OrdersCategoryDark: Story = {
  args: {
    activeCategory: "orders",
  },
  decorators: [withDarkTheme],
};

export const NoCategoriesLight: Story = {
  args: { categories: [] },
  decorators: [withLightTheme],
};

export const NoCategoriesDark: Story = {
  args: {
    categories: [],
  },
  decorators: [withDarkTheme],
};

export const ManyCategoriesLight: Story = {
  args: {
    categories: SampleCategories,
  },
  decorators: [withLightTheme],
};

export const ManyCategoriesDark: Story = {
  args: {
    categories: SampleCategories,
  },
  decorators: [withDarkTheme],
};

export const SingleFaqLight: Story = {
  args: {
    faqs: sampleFaqsData.slice(0, 1),
  },
  decorators: [withLightTheme],
};

export const SingleFaqDark: Story = {
  args: {
    faqs: sampleFaqsData.slice(0, 1),
  },
  decorators: [withDarkTheme],
};

export const ManyFaqsLight: Story = {
  args: {
    faqs: sampleFaqsData,
  },
  decorators: [withLightTheme],
};

export const ManyFaqsDark: Story = {
  args: {
    faqs: sampleFaqsData,
  },
  decorators: [withDarkTheme],
};

export const LongFaqAnswerLight: Story = {
  args: {
    faqs: sampleFaqsData.slice(-1),
  },
  decorators: [withLightTheme],
};

export const LongFaqAnswerDark: Story = {
  args: {
    faqs: sampleFaqsData.slice(-1),
  },
  decorators: [withDarkTheme],
};

export const ShortFaqAnswerLight: Story = {
  args: {
    faqs: ShortFaqsData,
  },
  decorators: [withLightTheme],
};

export const ShortFaqAnswerDark: Story = {
  args: {
    faqs: ShortFaqsData,
  },
  decorators: [withDarkTheme],
};

export const SingleArticleLight: Story = {
  args: {
    articles: sampleArticlesData.slice(0, 1),
  },
  decorators: [withLightTheme],
};

export const SingleArticleDark: Story = {
  args: {
    articles: sampleArticlesData.slice(0, 1),
  },
  decorators: [withDarkTheme],
};

export const ManyArticlesLight: Story = {
  args: {
    articles: sampleArticlesData,
  },
  decorators: [withLightTheme],
};

export const ManyArticlesDark: Story = {
  args: {
    articles: sampleArticlesData,
  },
  decorators: [withDarkTheme],
};

export const ArticlesWithBadgesLight: Story = {
  args: {
    articles: sampleArticlesData.slice(0, 4),
  },
  decorators: [withLightTheme],
};

export const ArticlesWithBadgesDark: Story = {
  args: {
    articles: sampleArticlesData.slice(0, 4),
  },
  decorators: [withDarkTheme],
};

export const ArticlesWithoutBadgesLight: Story = {
  args: {
    articles: articlesWithoutBadgesStory,
  },
  decorators: [withLightTheme],
};

export const ArticlesWithoutBadgesDark: Story = {
  args: {
    articles: articlesWithoutBadgesStory,
  },
  decorators: [withDarkTheme],
};

export const LongArticleTitleLight: Story = {
  args: {
    articles: [articleWithLongTitle],
  },
  decorators: [withLightTheme],
};

export const LongArticleTitleDark: Story = {
  args: {
    articles: [articleWithLongTitle],
  },
  decorators: [withDarkTheme],
};

export const WithContactDetailsLight: Story = {
  args: {
    contactEmail: "support@example.com",
    contactPhone: "+44 20 1234 5678",
  },
  decorators: [withLightTheme],
};

export const WithContactDetailsDark: Story = {
  args: {
    contactEmail: "support@example.com",
    contactPhone: "+44 20 1234 5678",
  },
  decorators: [withDarkTheme],
};

export const WithEmailOnlyLight: Story = {
  args: { contactEmail: "help@example.com" },
  decorators: [withLightTheme],
};

export const WithEmailOnlyDark: Story = {
  args: {
    contactEmail: "help@example.com",
  },
  decorators: [withDarkTheme],
};

export const WithPhoneOnlyLight: Story = {
  args: { contactPhone: "+1 800 555 0123" },
  decorators: [withLightTheme],
};

export const WithPhoneOnlyDark: Story = {
  args: {
    contactPhone: "+1 800 555 0123",
  },
  decorators: [withDarkTheme],
};

export const NoContactDetailsLight: Story = {
  decorators: [withLightTheme],
};

export const NoContactDetailsDark: Story = {
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <HelpCenter />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <HelpCenter />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <HelpCenter />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <HelpCenter />
    </View>
  ),
};

export const VeryLongFaqQuestionLight: Story = {
  args: {
    faqs: sampleFaqsData.filter((faq) => faq.id === "11"),
  },
  decorators: [withLightTheme],
};

export const VeryLongFaqQuestionDark: Story = {
  args: {
    faqs: sampleFaqsData.filter((faq) => faq.id === "11"),
  },
  decorators: [withDarkTheme],
};

export const AllNewBadgeArticlesLight: Story = {
  args: {
    articles: sampleArticlesData.filter((article) => article.badge === "New"),
  },
  decorators: [withLightTheme],
};

export const AllNewBadgeArticlesDark: Story = {
  args: {
    articles: sampleArticlesData.filter((article) => article.badge === "New"),
  },
  decorators: [withDarkTheme],
};
