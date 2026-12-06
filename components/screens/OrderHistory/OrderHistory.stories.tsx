import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { OrderHistory } from "./OrderHistory";
import {
  SampleOrders,
  SampleOrdersWithCancelledStatus,
  SampleOrdersWithDeliveredStatus,
  SampleOrdersWithLargeOrderNumbers,
  SampleOrdersWithPreviews,
  SampleOrdersWithProcessingStatus,
  SampleOrdersWithRefundedStatus,
  SampleOrdersWithShippedStatus,
} from "./SampleOrderHistoryData";

const meta = {
  title: "Screens/OrderHistory",
  component: OrderHistory,
} satisfies Meta<typeof OrderHistory>;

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
  args: { orders: [] },
  decorators: [withLightTheme],
};

export const EmptyDark: Story = {
  args: {
    orders: [],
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

export const WithErrorLight: Story = {
  args: {
    errorMessage:
      "Unable to load orders. Please check your connection and try again.",
  },
  decorators: [withLightTheme],
};

export const WithErrorDark: Story = {
  args: {
    errorMessage:
      "Unable to load orders. Please check your connection and try again.",
  },
  decorators: [withDarkTheme],
};

export const SingleOrderLight: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10001",
        date: "10 Apr 2026",
        status: "delivered",
        itemCount: 1,
        total: "$49.99",
        items: [{ id: "a", name: "Blue Sneakers", qty: 1 }],
      },
    ],
  },
  decorators: [withLightTheme],
};

export const SingleOrderDark: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10001",
        date: "10 Apr 2026",
        status: "delivered",
        itemCount: 1,
        total: "$49.99",
        items: [{ id: "a", name: "Blue Sneakers", qty: 1 }],
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const ThreeOrdersLight: Story = {
  args: {
    orders: SampleOrdersWithLargeOrderNumbers,
  },
  decorators: [withLightTheme],
};

export const ThreeOrdersDark: Story = {
  args: {
    orders: SampleOrdersWithLargeOrderNumbers,
  },
  decorators: [withDarkTheme],
};

export const ManyOrdersLight: Story = {
  args: {
    orders: SampleOrders,
  },
  decorators: [withLightTheme],
};

export const ManyOrdersDark: Story = {
  args: {
    orders: SampleOrders,
  },
  decorators: [withDarkTheme],
};

export const AllProcessingLight: Story = {
  args: {
    orders: SampleOrdersWithProcessingStatus,
  },
  decorators: [withLightTheme],
};

export const AllProcessingDark: Story = {
  args: {
    orders: SampleOrdersWithProcessingStatus,
  },
  decorators: [withDarkTheme],
};

export const AllShippedLight: Story = {
  args: {
    orders: SampleOrdersWithShippedStatus,
  },
  decorators: [withLightTheme],
};

export const AllShippedDark: Story = {
  args: {
    orders: SampleOrdersWithShippedStatus,
  },
  decorators: [withDarkTheme],
};

export const AllDeliveredLight: Story = {
  args: {
    orders: SampleOrdersWithDeliveredStatus,
  },
  decorators: [withLightTheme],
};

export const AllDeliveredDark: Story = {
  args: {
    orders: SampleOrdersWithDeliveredStatus,
  },
  decorators: [withDarkTheme],
};

export const AllCancelledLight: Story = {
  args: {
    orders: SampleOrdersWithCancelledStatus,
  },
  decorators: [withLightTheme],
};

export const AllCancelledDark: Story = {
  args: {
    orders: SampleOrdersWithCancelledStatus,
  },
  decorators: [withDarkTheme],
};

export const AllRefundedLight: Story = {
  args: {
    orders: SampleOrdersWithRefundedStatus,
  },
  decorators: [withLightTheme],
};

export const AllRefundedDark: Story = {
  args: {
    orders: SampleOrdersWithRefundedStatus,
  },
  decorators: [withDarkTheme],
};

export const MixedStatusesLight: Story = {
  args: {
    orders: SampleOrders,
  },
  decorators: [withLightTheme],
};

export const MixedStatusesDark: Story = {
  args: {
    orders: SampleOrders,
  },
  decorators: [withDarkTheme],
};

export const OrdersWithPreviewsLight: Story = {
  args: {
    orders: SampleOrdersWithPreviews,
  },
  decorators: [withLightTheme],
};

export const OrdersWithPreviewsDark: Story = {
  args: {
    orders: SampleOrdersWithPreviews,
  },
  decorators: [withDarkTheme],
};

export const OrdersWithoutPreviewsLight: Story = {
  args: {
    orders: SampleOrdersWithPreviews,
  },
  decorators: [withLightTheme],
};

export const OrdersWithoutPreviewsDark: Story = {
  args: {
    orders: SampleOrdersWithPreviews,
  },
  decorators: [withDarkTheme],
};

export const OrderWithThreeItemsLight: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10042",
        date: "10 Apr 2026",
        status: "delivered",
        itemCount: 3,
        total: "$99.97",
        items: [
          { id: "a", name: "Item One", qty: 1 },
          { id: "b", name: "Item Two", qty: 2 },
          { id: "c", name: "Item Three", qty: 1 },
        ],
      },
    ],
  },
  decorators: [withLightTheme],
};

export const OrderWithThreeItemsDark: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10042",
        date: "10 Apr 2026",
        status: "delivered",
        itemCount: 3,
        total: "$99.97",
        items: [
          { id: "a", name: "Item One", qty: 1 },
          { id: "b", name: "Item Two", qty: 2 },
          { id: "c", name: "Item Three", qty: 1 },
        ],
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const OrderWithOneItemLight: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10041",
        date: "05 Apr 2026",
        status: "shipped",
        itemCount: 1,
        total: "$89.99",
        items: [{ id: "a", name: "Wireless Headphones", qty: 1 }],
      },
    ],
  },
  decorators: [withLightTheme],
};

export const OrderWithOneItemDark: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10041",
        date: "05 Apr 2026",
        status: "shipped",
        itemCount: 1,
        total: "$89.99",
        items: [{ id: "a", name: "Wireless Headphones", qty: 1 }],
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const WithLoadMoreLight: Story = {
  args: { hasMore: true },
  decorators: [withLightTheme],
};

export const WithLoadMoreDark: Story = {
  args: {
    hasMore: true,
  },
  decorators: [withDarkTheme],
};

export const NoLoadMoreLight: Story = {
  args: { hasMore: false },
  decorators: [withLightTheme],
};

export const NoLoadMoreDark: Story = {
  args: {
    hasMore: false,
  },
  decorators: [withDarkTheme],
};

export const LargeOrderNumbersLight: Story = {
  args: {
    orders: SampleOrdersWithLargeOrderNumbers,
  },
  decorators: [withLightTheme],
};

export const LargeOrderNumbersDark: Story = {
  args: {
    orders: SampleOrdersWithLargeOrderNumbers,
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <OrderHistory />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <OrderHistory />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <OrderHistory />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <OrderHistory />
    </View>
  ),
};

export const LongOrderNumberTextLight: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#VERY-LONG-ORDER-NUMBER-2026-04-11",
        date: "11 Apr 2026",
        status: "processing",
        itemCount: 1,
        total: "$19.99",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const LongOrderNumberTextDark: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#VERY-LONG-ORDER-NUMBER-2026-04-11",
        date: "11 Apr 2026",
        status: "processing",
        itemCount: 1,
        total: "$19.99",
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const ZeroTotalLight: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10001",
        date: "10 Apr 2026",
        status: "delivered",
        itemCount: 1,
        total: "$0.00",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const ZeroTotalDark: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10001",
        date: "10 Apr 2026",
        status: "delivered",
        itemCount: 1,
        total: "$0.00",
      },
    ],
  },
  decorators: [withDarkTheme],
};

/** Stresses very large currency totals in the total column (distinct from LargeOrderNumbers*). */
export const LargeTotalLight: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10042",
        date: "10 Apr 2026",
        status: "delivered",
        itemCount: 3,
        total: "$1,234,567.89",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const LargeTotalDark: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10042",
        date: "10 Apr 2026",
        status: "delivered",
        itemCount: 3,
        total: "$1,234,567.89",
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const LongProductNameLight: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10042",
        date: "10 Apr 2026",
        status: "delivered",
        itemCount: 1,
        total: "$249.99",
        items: [
          {
            id: "a",
            name: "Ultra-Premium Handcrafted Leather Oxford Shoes with Memory Foam Insoles",
            qty: 1,
          },
        ],
      },
    ],
  },
  decorators: [withLightTheme],
};

export const LongProductNameDark: Story = {
  args: {
    orders: [
      {
        id: "1",
        orderNumber: "#10042",
        date: "10 Apr 2026",
        status: "delivered",
        itemCount: 1,
        total: "$249.99",
        items: [
          {
            id: "a",
            name: "Ultra-Premium Handcrafted Leather Oxford Shoes with Memory Foam Insoles",
            qty: 1,
          },
        ],
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const HasMoreToLoadLight: Story = {
  args: {
    hasMore: true,
  },
  decorators: [withLightTheme],
};

export const HasMoreToLoadDark: Story = {
  args: {
    hasMore: true,
  },
  decorators: [withDarkTheme],
};
