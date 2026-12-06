import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import {
  SampleFilters,
  SampleResults,
  SampleSearchResultLong,
  SampleSingleResult,
} from "./SampleSearchData";
import { Search } from "./Search";

const meta = {
  title: "Screens/Search",
  component: Search,
} satisfies Meta<typeof Search>;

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

export const SearchingLight: Story = {
  args: { isSearching: true, hasSearched: true },
  decorators: [withLightTheme],
};

export const SearchingDark: Story = {
  args: {
    isSearching: true,
    hasSearched: true,
  },
  decorators: [withDarkTheme],
};

export const PreSearchLight: Story = {
  args: { hasSearched: false },
  decorators: [withLightTheme],
};

export const PreSearchDark: Story = {
  args: {
    hasSearched: false,
  },
  decorators: [withDarkTheme],
};

export const NoResultsLight: Story = {
  args: { hasSearched: true, results: [], totalResults: 0 },
  decorators: [withLightTheme],
};

export const NoResultsDark: Story = {
  args: {
    hasSearched: true,
    results: [],
    totalResults: 0,
  },
  decorators: [withDarkTheme],
};

export const WithResultsLight: Story = {
  args: { hasSearched: true },
  decorators: [withLightTheme],
};

export const WithResultsDark: Story = {
  args: {
    hasSearched: true,
  },
  decorators: [withDarkTheme],
};

export const PrePopulatedQueryLight: Story = {
  args: { initialQuery: "running shoes", hasSearched: true },
  decorators: [withLightTheme],
};

export const PrePopulatedQueryDark: Story = {
  args: {
    initialQuery: "running shoes",
    hasSearched: true,
  },
  decorators: [withDarkTheme],
};

export const EmptyQueryLight: Story = {
  args: { initialQuery: "", hasSearched: false },
  decorators: [withLightTheme],
};

export const EmptyQueryDark: Story = {
  args: {
    initialQuery: "",
    hasSearched: false,
  },
  decorators: [withDarkTheme],
};

export const LongQueryLight: Story = {
  args: {
    initialQuery:
      "ultra premium handcrafted leather oxford shoes memory foam insoles extra wide",
    hasSearched: true,
  },
  decorators: [withLightTheme],
};

export const LongQueryDark: Story = {
  args: {
    initialQuery:
      "ultra premium handcrafted leather oxford shoes memory foam insoles extra wide",
    hasSearched: true,
  },
  decorators: [withDarkTheme],
};

export const SpecialCharsQueryLight: Story = {
  args: { initialQuery: "C++ & Python / React-Native", hasSearched: true },
  decorators: [withLightTheme],
};

export const SpecialCharsQueryDark: Story = {
  args: {
    initialQuery: "C++ & Python / React-Native",
    hasSearched: true,
  },
  decorators: [withDarkTheme],
};

export const AllFilterLight: Story = {
  args: { activeFilter: "all", hasSearched: true },
  decorators: [withLightTheme],
};

export const AllFilterDark: Story = {
  args: {
    activeFilter: "all",
    hasSearched: true,
  },
  decorators: [withDarkTheme],
};

export const ProductsFilterLight: Story = {
  args: { activeFilter: "products", hasSearched: true },
  decorators: [withLightTheme],
};

export const ProductsFilterDark: Story = {
  args: {
    activeFilter: "products",
    hasSearched: true,
  },
  decorators: [withDarkTheme],
};

export const ArticlesFilterLight: Story = {
  args: { activeFilter: "articles", hasSearched: true },
  decorators: [withLightTheme],
};

export const ArticlesFilterDark: Story = {
  args: {
    activeFilter: "articles",
    hasSearched: true,
  },
  decorators: [withDarkTheme],
};

export const NoFiltersLight: Story = {
  args: { filters: [], hasSearched: true },
  decorators: [withLightTheme],
};

export const NoFiltersDark: Story = {
  args: {
    filters: [],
    hasSearched: true,
  },
  decorators: [withDarkTheme],
};

export const ManyFiltersLight: Story = {
  args: {
    hasSearched: true,
    filters: SampleFilters,
  },
  decorators: [withLightTheme],
};

export const ManyFiltersDark: Story = {
  args: {
    hasSearched: true,
    filters: SampleFilters,
  },
  decorators: [withDarkTheme],
};

export const SingleResultLight: Story = {
  args: {
    hasSearched: true,
    results: SampleSingleResult,
    totalResults: 1,
  },
  decorators: [withLightTheme],
};

export const SingleResultDark: Story = {
  args: {
    hasSearched: true,
    results: SampleSingleResult,
    totalResults: 1,
  },
  decorators: [withDarkTheme],
};

export const FiveResultsLight: Story = {
  args: { hasSearched: true },
  decorators: [withLightTheme],
};

export const FiveResultsDark: Story = {
  args: {
    hasSearched: true,
  },
  decorators: [withDarkTheme],
};

export const ManyResultsLight: Story = {
  args: {
    hasSearched: true,
    totalResults: 200,
    results: SampleResults,
  },
  decorators: [withLightTheme],
};

export const ManyResultsDark: Story = {
  args: {
    hasSearched: true,
    totalResults: 200,
    results: SampleResults,
  },
  decorators: [withDarkTheme],
};

export const ResultsWithBadgesLight: Story = {
  args: {
    hasSearched: true,
    results: SampleResults,
  },
  decorators: [withLightTheme],
};

export const ResultsWithBadgesDark: Story = {
  args: {
    hasSearched: true,
    results: SampleResults,
  },
  decorators: [withDarkTheme],
};

export const ResultsWithMetaLight: Story = {
  args: {
    hasSearched: true,
    results: SampleResults,
  },
  decorators: [withLightTheme],
};

export const ResultsWithMetaDark: Story = {
  args: {
    hasSearched: true,
    results: SampleResults,
  },
  decorators: [withDarkTheme],
};

export const ResultsNoBadgesOrMetaLight: Story = {
  args: {
    hasSearched: true,
    results: [
      { id: "1", title: "Simple Result One" },
      { id: "2", title: "Simple Result Two", subtitle: "A subtitle here" },
      { id: "3", title: "Simple Result Three" },
    ],
  },
  decorators: [withLightTheme],
};

export const ResultsNoBadgesOrMetaDark: Story = {
  args: {
    hasSearched: true,
    results: [
      { id: "1", title: "Simple Result One" },
      { id: "2", title: "Simple Result Two", subtitle: "A subtitle here" },
      { id: "3", title: "Simple Result Three" },
    ],
  },
  decorators: [withDarkTheme],
};

export const FirstPageLight: Story = {
  args: { hasSearched: true, currentPage: 1, totalPages: 5, totalResults: 50 },
  decorators: [withLightTheme],
};

export const FirstPageDark: Story = {
  args: {
    hasSearched: true,
    currentPage: 1,
    totalPages: 5,
    totalResults: 50,
  },
  decorators: [withDarkTheme],
};

export const MiddlePageLight: Story = {
  args: { hasSearched: true, currentPage: 3, totalPages: 5, totalResults: 50 },
  decorators: [withLightTheme],
};

export const MiddlePageDark: Story = {
  args: {
    hasSearched: true,
    currentPage: 3,
    totalPages: 5,
    totalResults: 50,
  },
  decorators: [withDarkTheme],
};

export const LastPageLight: Story = {
  args: { hasSearched: true, currentPage: 5, totalPages: 5, totalResults: 50 },
  decorators: [withLightTheme],
};

export const LastPageDark: Story = {
  args: {
    hasSearched: true,
    currentPage: 5,
    totalPages: 5,
    totalResults: 50,
  },
  decorators: [withDarkTheme],
};

export const SinglePageLight: Story = {
  args: { hasSearched: true, currentPage: 1, totalPages: 1, totalResults: 5 },
  decorators: [withLightTheme],
};

export const SinglePageDark: Story = {
  args: {
    hasSearched: true,
    currentPage: 1,
    totalPages: 1,
    totalResults: 5,
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  args: {
    hasSearched: true,
  },
  decorators: [withLightTheme],
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Search {...args} />
    </View>
  ),
};

export const NarrowScreenDark: Story = {
  args: {
    hasSearched: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Search {...args} />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: (args) => (
    <View style={{ width: 600, flex: 1 }}>
      <Search {...args} />
    </View>
  ),
  args: {
    hasSearched: true,
  },
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  args: {
    hasSearched: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 600, flex: 1 }}>
      <Search {...args} />
    </View>
  ),
};

export const LongResultTitleLight: Story = {
  args: {
    hasSearched: true,
    results: [
      {
        id: "1",
        title:
          "Ultra-Premium Handcrafted Genuine Italian Leather Oxford Dress Shoes with Memory Foam Insoles and Anti-Slip Rubber Sole",
        subtitle: "Premium footwear for all occasions",
        badge: "Bestseller",
        badgeVariant: "success",
        meta: "Product",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const LongResultTitleDark: Story = {
  args: {
    hasSearched: true,
    results: [
      {
        id: "1",
        title:
          "Ultra-Premium Handcrafted Genuine Italian Leather Oxford Dress Shoes with Memory Foam Insoles and Anti-Slip Rubber Sole",
        subtitle: "Premium footwear for all occasions",
        badge: "Bestseller",
        badgeVariant: "success",
        meta: "Product",
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const LongSubtitleLight: Story = {
  args: {
    hasSearched: true,
    results: SampleSearchResultLong,
  },
  decorators: [withLightTheme],
};

export const LongSubtitleDark: Story = {
  args: {
    hasSearched: true,
    results: SampleSearchResultLong,
  },
  decorators: [withDarkTheme],
};

export const ZeroTotalResultsLight: Story = {
  args: { hasSearched: true, results: [], totalResults: 0 },
  decorators: [withLightTheme],
};

export const ZeroTotalResultsDark: Story = {
  args: {
    hasSearched: true,
    results: [],
    totalResults: 0,
  },
  decorators: [withDarkTheme],
};

export const LargeResultCountLight: Story = {
  args: {
    hasSearched: true,
    totalResults: 10000,
    currentPage: 1,
    totalPages: 100,
  },
  decorators: [withLightTheme],
};

export const LargeResultCountDark: Story = {
  args: {
    hasSearched: true,
    totalResults: 10000,
    currentPage: 1,
    totalPages: 100,
  },
  decorators: [withDarkTheme],
};
