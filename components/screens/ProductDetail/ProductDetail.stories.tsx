import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { ProductDetail } from "./ProductDetail";
import {
  sampleProductsData,
  sampleReviewsData,
} from "./SampleProductDetailData";

const meta = {
  title: "Screens/ProductDetail",
  component: ProductDetail,
} satisfies Meta<typeof ProductDetail>;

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

export const AddingToCartLight: Story = {
  args: { isAddingToCart: true },
  decorators: [withLightTheme],
};

export const AddingToCartDark: Story = {
  args: {
    isAddingToCart: true,
  },
  decorators: [withDarkTheme],
};

export const AddedToCartSuccessLight: Story = {
  args: { addedToCart: true },
  decorators: [withLightTheme],
};

export const AddedToCartSuccessDark: Story = {
  args: {
    addedToCart: true,
  },
  decorators: [withDarkTheme],
};

export const AddToCartErrorLight: Story = {
  args: { errorMessage: "Unable to add item to cart. Please try again." },
  decorators: [withLightTheme],
};

export const AddToCartErrorDark: Story = {
  args: {
    errorMessage: "Unable to add item to cart. Please try again.",
  },
  decorators: [withDarkTheme],
};

export const InStockLight: Story = {
  args: {
    product: sampleProductsData.InStock,
  },
  decorators: [withLightTheme],
};

export const InStockDark: Story = {
  args: {
    product: sampleProductsData.InStock,
  },
  decorators: [withDarkTheme],
};

export const LowStockLight: Story = {
  args: {
    product: sampleProductsData.LowStock,
  },
  decorators: [withLightTheme],
};

export const LowStockDark: Story = {
  args: {
    product: sampleProductsData.LowStock,
  },
  decorators: [withDarkTheme],
};

export const OutOfStockLight: Story = {
  args: {
    product: sampleProductsData.OutOfStock,
  },
  decorators: [withLightTheme],
};

export const OutOfStockDark: Story = {
  args: {
    product: sampleProductsData.OutOfStock,
  },
  decorators: [withDarkTheme],
};

export const DetailsTabLight: Story = {
  args: { activeTab: "details" },
  decorators: [withLightTheme],
};

export const DetailsTabDark: Story = {
  args: {
    activeTab: "details",
  },
  decorators: [withDarkTheme],
};

export const ReviewsTabLight: Story = {
  args: { activeTab: "reviews" },
  decorators: [withLightTheme],
};

export const ReviewsTabDark: Story = {
  args: {
    activeTab: "reviews",
  },
  decorators: [withDarkTheme],
};

export const ShippingTabLight: Story = {
  args: { activeTab: "shipping" },
  decorators: [withLightTheme],
};

export const ShippingTabDark: Story = {
  args: {
    activeTab: "shipping",
  },
  decorators: [withDarkTheme],
};

export const ReviewsTabEmptyLight: Story = {
  args: { activeTab: "reviews", reviews: [] },
  decorators: [withLightTheme],
};

export const ReviewsTabEmptyDark: Story = {
  args: {
    activeTab: "reviews",
    reviews: [],
  },
  decorators: [withDarkTheme],
};

export const ReviewsTabSingleLight: Story = {
  args: {
    activeTab: "reviews",
    reviews: sampleReviewsData.slice(0, 1),
  },
  decorators: [withLightTheme],
};

export const ReviewsTabSingleDark: Story = {
  args: {
    activeTab: "reviews",
    reviews: sampleReviewsData.slice(0, 1),
  },
  decorators: [withDarkTheme],
};

export const ReviewsTabManyLight: Story = {
  args: {
    activeTab: "reviews",
    reviews: sampleReviewsData,
  },
  decorators: [withLightTheme],
};

export const ReviewsTabManyDark: Story = {
  args: {
    activeTab: "reviews",
    reviews: sampleReviewsData,
  },
  decorators: [withDarkTheme],
};

export const WithOriginalPriceLight: Story = {
  args: {
    product: sampleProductsData.NoOriginalPrice,
  },
  decorators: [withLightTheme],
};

export const WithOriginalPriceDark: Story = {
  args: {
    product: sampleProductsData.NoOriginalPrice,
  },
  decorators: [withDarkTheme],
};

export const NoOriginalPriceLight: Story = {
  args: {
    product: sampleProductsData.NoOriginalPrice,
  },
  decorators: [withLightTheme],
};

export const NoOriginalPriceDark: Story = {
  args: {
    product: sampleProductsData.NoOriginalPrice,
  },
  decorators: [withDarkTheme],
};

export const VeryHighPriceLight: Story = {
  args: {
    product: sampleProductsData.VeryHighPrice,
  },
  decorators: [withLightTheme],
};

export const VeryHighPriceDark: Story = {
  args: {
    product: sampleProductsData.VeryHighPrice,
  },
  decorators: [withDarkTheme],
};

export const FreeProductLight: Story = {
  args: {
    product: sampleProductsData.FreeProduct,
  },
  decorators: [withLightTheme],
};

export const FreeProductDark: Story = {
  args: {
    product: sampleProductsData.FreeProduct,
  },
  decorators: [withDarkTheme],
};

export const PerfectRatingLight: Story = {
  args: {
    product: sampleProductsData.PerfectRating,
  },
  decorators: [withLightTheme],
};

export const PerfectRatingDark: Story = {
  args: {
    product: sampleProductsData.PerfectRating,
  },
  decorators: [withDarkTheme],
};

export const LowRatingLight: Story = {
  args: {
    product: sampleProductsData.LowRating,
  },
  decorators: [withLightTheme],
};

export const LowRatingDark: Story = {
  args: {
    product: sampleProductsData.LowRating,
  },
  decorators: [withDarkTheme],
};

export const ZeroRatingLight: Story = {
  args: {
    product: sampleProductsData.ZeroRating,
  },
  decorators: [withLightTheme],
};

export const ZeroRatingDark: Story = {
  args: {
    product: sampleProductsData.ZeroRating,
  },
  decorators: [withDarkTheme],
};

export const ZeroReviewCountLight: Story = {
  args: {
    product: sampleProductsData.ZeroReviewCount,
    reviews: [],
  },
  decorators: [withLightTheme],
};

export const ZeroReviewCountDark: Story = {
  args: {
    product: sampleProductsData.ZeroReviewCount,
    reviews: [],
  },
  decorators: [withDarkTheme],
};

export const ManyReviewsLight: Story = {
  args: {
    product: sampleProductsData.LargeRating,
  },
  decorators: [withLightTheme],
};

export const ManyReviewsDark: Story = {
  args: {
    product: sampleProductsData.LargeRating,
  },
  decorators: [withDarkTheme],
};

export const QuantityOneLight: Story = {
  args: { quantity: 1 },
  decorators: [withLightTheme],
};

export const QuantityOneDark: Story = {
  args: {
    quantity: 1,
  },
  decorators: [withDarkTheme],
};

export const QuantityMaxLight: Story = {
  args: { quantity: 99 },
  decorators: [withLightTheme],
};

export const QuantityMaxDark: Story = {
  args: {
    quantity: 99,
  },
  decorators: [withDarkTheme],
};

export const QuantityMidLight: Story = {
  args: { quantity: 5 },
  decorators: [withLightTheme],
};

export const QuantityMidDark: Story = {
  args: {
    quantity: 5,
  },
  decorators: [withDarkTheme],
};

export const ManySpecsLight: Story = {
  args: {
    activeTab: "details",
    product: sampleProductsData.withSpecs,
  },
  decorators: [withLightTheme],
};

export const ManySpecsDark: Story = {
  args: {
    activeTab: "details",
    product: sampleProductsData.withSpecs,
  },
  decorators: [withDarkTheme],
};

export const NoSpecsLight: Story = {
  args: {
    activeTab: "details",
    product: sampleProductsData.noSpecs,
  },
  decorators: [withLightTheme],
};

export const NoSpecsDark: Story = {
  args: {
    activeTab: "details",
    product: sampleProductsData.noSpecs,
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <ProductDetail />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <ProductDetail />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <ProductDetail />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <ProductDetail />
    </View>
  ),
};

export const LongProductNameLight: Story = {
  args: {
    product: sampleProductsData.longProductName,
  },
  decorators: [withLightTheme],
};

export const LongProductNameDark: Story = {
  args: {
    product: sampleProductsData.longProductName,
  },
  decorators: [withDarkTheme],
};

export const LongDescriptionLight: Story = {
  args: {
    activeTab: "details",
    product: sampleProductsData.longDescription,
  },
  decorators: [withLightTheme],
};

export const LongDescriptionDark: Story = {
  args: {
    activeTab: "details",
    product: sampleProductsData.longDescription,
  },
  decorators: [withDarkTheme],
};

export const ShortDescriptionLight: Story = {
  args: {
    activeTab: "details",
    product: sampleProductsData.shortDescription,
  },
  decorators: [withLightTheme],
};

export const ShortDescriptionDark: Story = {
  args: {
    activeTab: "details",
    product: sampleProductsData.shortDescription,
  },
  decorators: [withDarkTheme],
};
