import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Favorites } from "./Favorites";
import {
  ExpensiveFavoritesItems,
  SampleFavoritesCategories,
  SampleFavoritesItems,
  WithSalePricesFavoritesItems,
} from "./SampleFavoriteData";

const meta = {
  title: "Screens/Favorites",
  component: Favorites,
} satisfies Meta<typeof Favorites>;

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

export const EmptyLight: Story = {
  args: { items: [] },
  decorators: [withLightTheme],
};

export const EmptyDark: Story = {
  args: {
    items: [],
  },
  decorators: [withDarkTheme],
};

export const ForcedEmptyLight: Story = {
  args: { isEmpty: true },
  decorators: [withLightTheme],
};

export const ForcedEmptyDark: Story = {
  args: {
    isEmpty: true,
  },
  decorators: [withDarkTheme],
};

export const AllItemsInCartLight: Story = {
  args: {
    items: ExpensiveFavoritesItems,
  },
  decorators: [withLightTheme],
};

export const AllItemsInCartDark: Story = {
  args: {
    items: ExpensiveFavoritesItems,
  },
  decorators: [withDarkTheme],
};

export const SingleItemLight: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "Premium Running Shoes",
        price: "$129.99",
        originalPrice: "$159.99",
        category: "Footwear",
        badge: "Sale",
        badgeVariant: "warning",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const SingleItemDark: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "Premium Running Shoes",
        price: "$129.99",
        originalPrice: "$159.99",
        category: "Footwear",
        badge: "Sale",
        badgeVariant: "warning",
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const TwoItemsLight: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "Running Shoes",
        price: "$129.99",
        category: "Footwear",
      },
      {
        id: "2",
        name: "Graphic T-Shirt",
        price: "$24.99",
        category: "Clothing",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const TwoItemsDark: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "Running Shoes",
        price: "$129.99",
        category: "Footwear",
      },
      {
        id: "2",
        name: "Graphic T-Shirt",
        price: "$24.99",
        category: "Clothing",
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const ManyItemsLight: Story = {
  args: {
    items: SampleFavoritesItems,
  },
  decorators: [withLightTheme],
};

export const ManyItemsDark: Story = {
  args: {
    items: SampleFavoritesItems,
  },
  decorators: [withDarkTheme],
};

export const OddItemCountLight: Story = {
  args: {
    items: ExpensiveFavoritesItems,
  },
  decorators: [withLightTheme],
};

export const OddItemCountDark: Story = {
  args: {
    items: ExpensiveFavoritesItems,
  },
  decorators: [withDarkTheme],
};

export const AllCategoryLight: Story = {
  args: { activeCategory: "All" },
  decorators: [withLightTheme],
};

export const AllCategoryDark: Story = {
  args: {
    activeCategory: "All",
  },
  decorators: [withDarkTheme],
};

export const ClothingCategoryLight: Story = {
  args: { activeCategory: "Clothing" },
  decorators: [withLightTheme],
};

export const ClothingCategoryDark: Story = {
  args: {
    activeCategory: "Clothing",
  },
  decorators: [withDarkTheme],
};

export const FootwearCategoryLight: Story = {
  args: { activeCategory: "Footwear" },
  decorators: [withLightTheme],
};

export const FootwearCategoryDark: Story = {
  args: {
    activeCategory: "Footwear",
  },
  decorators: [withDarkTheme],
};

export const NoCategoryFilterLight: Story = {
  args: { categories: [] },
  decorators: [withLightTheme],
};

export const NoCategoryFilterDark: Story = {
  args: {
    categories: [],
  },
  decorators: [withDarkTheme],
};

export const ManyCategoriesLight: Story = {
  args: {
    categories: SampleFavoritesCategories,
  },
  decorators: [withLightTheme],
};

export const ManyCategoriesDark: Story = {
  args: {
    categories: SampleFavoritesCategories,
  },
  decorators: [withDarkTheme],
};

export const AllWithSalePriceLight: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "Shoes",
        price: "$89.99",
        originalPrice: "$129.99",
        category: "Footwear",
        badge: "Sale",
        badgeVariant: "warning",
      },
      {
        id: "2",
        name: "Shirt",
        price: "$19.99",
        originalPrice: "$34.99",
        category: "Clothing",
        badge: "Sale",
        badgeVariant: "warning",
      },
      {
        id: "3",
        name: "Belt",
        price: "$24.99",
        originalPrice: "$39.99",
        category: "Accessories",
        badge: "Sale",
        badgeVariant: "warning",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const AllWithSalePriceDark: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "Shoes",
        price: "$89.99",
        originalPrice: "$129.99",
        category: "Footwear",
        badge: "Sale",
        badgeVariant: "warning",
      },
      {
        id: "2",
        name: "Shirt",
        price: "$19.99",
        originalPrice: "$34.99",
        category: "Clothing",
        badge: "Sale",
        badgeVariant: "warning",
      },
      {
        id: "3",
        name: "Belt",
        price: "$24.99",
        originalPrice: "$39.99",
        category: "Accessories",
        badge: "Sale",
        badgeVariant: "warning",
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const NoSalePricesLight: Story = {
  args: {
    items: [
      { id: "1", name: "Shoes", price: "$129.99", category: "Footwear" },
      { id: "2", name: "Shirt", price: "$34.99", category: "Clothing" },
      { id: "3", name: "Belt", price: "$39.99", category: "Accessories" },
    ],
  },
  decorators: [withLightTheme],
};

export const NoSalePricesDark: Story = {
  args: {
    items: [
      { id: "1", name: "Shoes", price: "$129.99", category: "Footwear" },
      { id: "2", name: "Shirt", price: "$34.99", category: "Clothing" },
      { id: "3", name: "Belt", price: "$39.99", category: "Accessories" },
    ],
  },
  decorators: [withDarkTheme],
};

export const HighPricesLight: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "Designer Watch",
        price: "$4,999.99",
        category: "Accessories",
      },
      {
        id: "2",
        name: "Luxury Handbag",
        price: "$3,500.00",
        originalPrice: "$4,200.00",
        category: "Accessories",
        badge: "Sale",
        badgeVariant: "warning",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const HighPricesDark: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "Designer Watch",
        price: "$4,999.99",
        category: "Accessories",
      },
      {
        id: "2",
        name: "Luxury Handbag",
        price: "$3,500.00",
        originalPrice: "$4,200.00",
        category: "Accessories",
        badge: "Sale",
        badgeVariant: "warning",
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const ZeroPriceItemsLight: Story = {
  args: {
    items: [
      { id: "1", name: "Free Sample", price: "$0.00", category: "Clothing" },
      {
        id: "2",
        name: "Complimentary Gift",
        price: "$0.00",
        category: "Accessories",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const ZeroPriceItemsDark: Story = {
  args: {
    items: [
      { id: "1", name: "Free Sample", price: "$0.00", category: "Clothing" },
      {
        id: "2",
        name: "Complimentary Gift",
        price: "$0.00",
        category: "Accessories",
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const AllSaleBadgeLight: Story = {
  args: {
    items: WithSalePricesFavoritesItems,
  },
  decorators: [withLightTheme],
};

export const AllSaleBadgeDark: Story = {
  args: {
    items: WithSalePricesFavoritesItems,
  },
  decorators: [withDarkTheme],
};

export const AllNewBadgeLight: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "New Arrival 1",
        price: "$59.99",
        category: "Clothing",
        badge: "New",
        badgeVariant: "primary",
      },
      {
        id: "2",
        name: "New Arrival 2",
        price: "$89.99",
        category: "Footwear",
        badge: "New",
        badgeVariant: "primary",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const AllNewBadgeDark: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "New Arrival 1",
        price: "$59.99",
        category: "Clothing",
        badge: "New",
        badgeVariant: "primary",
      },
      {
        id: "2",
        name: "New Arrival 2",
        price: "$89.99",
        category: "Footwear",
        badge: "New",
        badgeVariant: "primary",
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const MixedBadgesLight: Story = {
  args: {
    items: SampleFavoritesItems,
  },
  decorators: [withLightTheme],
};

export const MixedBadgesDark: Story = {
  args: {
    items: SampleFavoritesItems,
  },
  decorators: [withDarkTheme],
};

export const NoBadgesLight: Story = {
  args: {
    items: [
      { id: "1", name: "Plain Shoes", price: "$79.99", category: "Footwear" },
      { id: "2", name: "Plain Shirt", price: "$24.99", category: "Clothing" },
      { id: "3", name: "Plain Belt", price: "$34.99", category: "Accessories" },
    ],
  },
  decorators: [withLightTheme],
};

export const NoBadgesDark: Story = {
  args: {
    items: [
      { id: "1", name: "Plain Shoes", price: "$79.99", category: "Footwear" },
      { id: "2", name: "Plain Shirt", price: "$24.99", category: "Clothing" },
      { id: "3", name: "Plain Belt", price: "$34.99", category: "Accessories" },
    ],
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Favorites />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Favorites />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Favorites />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
};

export const LongProductNameLight: Story = {
  args: {
    items: WithSalePricesFavoritesItems,
  },
  decorators: [withLightTheme],
};

export const LongProductNameDark: Story = {
  args: {
    items: WithSalePricesFavoritesItems,
  },
  decorators: [withDarkTheme],
};

export const LargeItemCountLight: Story = {
  args: {
    items: SampleFavoritesItems,
  },
  decorators: [withLightTheme],
};

export const LargeItemCountDark: Story = {
  args: {
    items: SampleFavoritesItems,
  },
  decorators: [withDarkTheme],
};

export const ClearAllButtonLight: Story = {
  decorators: [withLightTheme],
};

export const ClearAllButtonDark: Story = {
  decorators: [withDarkTheme],
};

export const AccessoriesCategoryLight: Story = {
  args: {
    activeCategory: "Accessories",
  },
  decorators: [withLightTheme],
};

export const AccessoriesCategoryDark: Story = {
  args: {
    activeCategory: "Accessories",
  },
  decorators: [withDarkTheme],
};
