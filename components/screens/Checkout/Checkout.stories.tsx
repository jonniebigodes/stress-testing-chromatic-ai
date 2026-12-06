import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Checkout } from "./Checkout";
import {
  ExpensiveCartItems,
  SampleCartItems,
  largeCartItems,
} from "./SampleCartData";

const meta = {
  title: "Screens/Checkout",
  component: Checkout,
} satisfies Meta<typeof Checkout>;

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

export const SubmittingOrderLight: Story = {
  args: { isSubmitting: true },
  decorators: [withLightTheme],
};

export const SubmittingOrderDark: Story = {
  args: {
    isSubmitting: true,
  },
  decorators: [withDarkTheme],
};

export const OrderSuccessLight: Story = {
  args: { isSuccess: true },
  decorators: [withLightTheme],
};

export const OrderSuccessDark: Story = {
  args: {
    isSuccess: true,
  },
  decorators: [withDarkTheme],
};

export const OrderErrorLight: Story = {
  args: {
    errorMessage:
      "Payment failed. Please check your card details and try again.",
  },
  decorators: [withLightTheme],
};

export const OrderErrorDark: Story = {
  args: {
    errorMessage:
      "Payment failed. Please check your card details and try again.",
  },
  decorators: [withDarkTheme],
};

export const EmptyCartLight: Story = {
  args: { cartItems: [] },
  decorators: [withLightTheme],
};

export const EmptyCartDark: Story = {
  args: {
    cartItems: [],
  },
  decorators: [withDarkTheme],
};

export const SingleItemLight: Story = {
  args: {
    cartItems: [
      {
        id: "1",
        name: "Wireless Headphones",
        variant: "Matte Black",
        quantity: 1,
        price: "$149.99",
      },
    ],
    subtotal: "$149.99",
    total: "$163.88",
  },
  decorators: [withLightTheme],
};

export const SingleItemDark: Story = {
  args: {
    cartItems: [
      {
        id: "1",
        name: "Wireless Headphones",
        variant: "Matte Black",
        quantity: 1,
        price: "$149.99",
      },
    ],
    subtotal: "$149.99",
    total: "$163.88",
  },
  decorators: [withDarkTheme],
};

export const ManyItemsLight: Story = {
  args: {
    cartItems: SampleCartItems,
  },
  decorators: [withLightTheme],
};

export const ManyItemsDark: Story = {
  decorators: [withDarkTheme],
  args: {
    cartItems: SampleCartItems,
  },
};

export const LongProductNamesLight: Story = {
  args: {
    cartItems: largeCartItems,
  },
  decorators: [withLightTheme],
};

export const LongProductNamesDark: Story = {
  args: {
    cartItems: largeCartItems,
  },
  decorators: [withDarkTheme],
};

export const HighQuantityItemsLight: Story = {
  args: {
    cartItems: [
      { id: "1", name: "Notebook", quantity: 50, price: "$2.99" },
      { id: "2", name: "Pen Set", quantity: 100, price: "$1.49" },
    ],
    subtotal: "$298.50",
    total: "$325.00",
  },
  decorators: [withLightTheme],
};

export const HighQuantityItemsDark: Story = {
  args: {
    cartItems: [
      { id: "1", name: "Notebook", quantity: 50, price: "$2.99" },
      { id: "2", name: "Pen Set", quantity: 100, price: "$1.49" },
    ],
    subtotal: "$298.50",
    total: "$325.00",
  },
  decorators: [withDarkTheme],
};

export const PromoIdleLight: Story = {
  args: { promoStatus: "idle" },
  decorators: [withLightTheme],
};

export const PromoIdleDark: Story = {
  args: {
    promoStatus: "idle",
  },
  decorators: [withDarkTheme],
};

export const PromoLoadingLight: Story = {
  args: { promoStatus: "loading" },
  decorators: [withLightTheme],
};

export const PromoLoadingDark: Story = {
  args: {
    promoStatus: "loading",
  },
  decorators: [withDarkTheme],
};

export const PromoValidLight: Story = {
  args: {
    promoStatus: "valid",
    promoCode: "SAVE10",
    promoDiscount: "$15.49",
  },
  decorators: [withLightTheme],
};

export const PromoValidDark: Story = {
  args: {
    promoStatus: "valid",
    promoCode: "SAVE10",
    promoDiscount: "$15.49",
  },
  decorators: [withDarkTheme],
};

export const PromoInvalidLight: Story = {
  args: {
    promoStatus: "invalid",
    promoCode: "BADCODE",
  },
  decorators: [withLightTheme],
};

export const PromoInvalidDark: Story = {
  args: {
    promoStatus: "invalid",
    promoCode: "BADCODE",
  },
  decorators: [withDarkTheme],
};

export const PromoWithDiscountLight: Story = {
  args: {
    promoStatus: "valid",
    promoCode: "HALFOFF",
    promoDiscount: "$77.18",
    subtotal: "$154.97",
    total: "$94.78",
  },
  decorators: [withLightTheme],
};

export const PromoWithDiscountDark: Story = {
  args: {
    promoStatus: "valid",
    promoCode: "HALFOFF",
    promoDiscount: "$77.18",
    subtotal: "$154.97",
    total: "$94.78",
  },
  decorators: [withDarkTheme],
};

export const NoAddressLight: Story = {
  args: {
    address: { name: "", line1: "", city: "", postcode: "" },
  },
  decorators: [withLightTheme],
};

export const NoAddressDark: Story = {
  args: {
    address: { name: "", line1: "", city: "", postcode: "" },
  },
  decorators: [withDarkTheme],
};

export const AddressWithLine2Light: Story = {
  args: {
    address: {
      name: "John Doe",
      line1: "100 Main Street",
      line2: "Apartment 3B",
      city: "Manchester",
      postcode: "M1 1AE",
    },
  },
  decorators: [withLightTheme],
};

export const AddressWithLine2Dark: Story = {
  args: {
    address: {
      name: "John Doe",
      line1: "100 Main Street",
      line2: "Apartment 3B",
      city: "Manchester",
      postcode: "M1 1AE",
    },
  },
  decorators: [withDarkTheme],
};

export const LongAddressNameLight: Story = {
  args: {
    address: {
      name: "Bartholomew Alexander Worthington-Hughes III",
      line1: "The Old Manor House, Long Lane",
      city: "Stratford-upon-Avon",
      postcode: "CV37 6AE",
    },
  },
  decorators: [withLightTheme],
};

export const LongAddressNameDark: Story = {
  args: {
    address: {
      name: "Bartholomew Alexander Worthington-Hughes III",
      line1: "The Old Manor House, Long Lane",
      city: "Stratford-upon-Avon",
      postcode: "CV37 6AE",
    },
  },
  decorators: [withDarkTheme],
};

export const InternationalAddressLight: Story = {
  args: {
    address: {
      name: "Marie Dupont",
      line1: "15 Rue de la Paix",
      city: "Paris",
      postcode: "75001",
    },
  },
  decorators: [withLightTheme],
};

export const InternationalAddressDark: Story = {
  args: {
    address: {
      name: "Marie Dupont",
      line1: "15 Rue de la Paix",
      city: "Paris",
      postcode: "75001",
    },
  },
  decorators: [withDarkTheme],
};

export const VisaCardLight: Story = {
  args: {
    paymentMethod: { label: "Visa ····4242", icon: "💳", variant: "primary" },
  },
  decorators: [withLightTheme],
};

export const VisaCardDark: Story = {
  args: {
    paymentMethod: { label: "Visa ····4242", icon: "💳", variant: "primary" },
  },
  decorators: [withDarkTheme],
};

export const MastercardMethodLight: Story = {
  args: {
    paymentMethod: {
      label: "Mastercard ····5678",
      icon: "💳",
      variant: "secondary",
    },
  },
  decorators: [withLightTheme],
};

export const MastercardMethodDark: Story = {
  args: {
    paymentMethod: {
      label: "Mastercard ····5678",
      icon: "💳",
      variant: "secondary",
    },
  },
  decorators: [withDarkTheme],
};

export const PaypalMethodLight: Story = {
  args: {
    paymentMethod: {
      label: "PayPal — user@email.com",
      icon: "🔵",
      variant: "success",
    },
  },
  decorators: [withLightTheme],
};

export const PaypalMethodDark: Story = {
  args: {
    paymentMethod: {
      label: "PayPal — user@email.com",
      icon: "🔵",
      variant: "success",
    },
  },
  decorators: [withDarkTheme],
};

export const NoPaymentMethodLight: Story = {
  args: {
    paymentMethod: {
      label: "No payment method selected",
      variant: "secondary",
    },
  },
  decorators: [withLightTheme],
};

export const NoPaymentMethodDark: Story = {
  args: {
    paymentMethod: {
      label: "No payment method selected",
      variant: "secondary",
    },
  },
  decorators: [withDarkTheme],
};

export const FreeShippingLight: Story = {
  args: {
    shippingCost: "Free",
    subtotal: "$89.99",
    tax: "$7.20",
    total: "$97.19",
  },
  decorators: [withLightTheme],
};

export const FreeShippingDark: Story = {
  args: {
    shippingCost: "Free",
    subtotal: "$89.99",
    tax: "$7.20",
    total: "$97.19",
  },
  decorators: [withDarkTheme],
};

export const HighTaxLight: Story = {
  args: {
    subtotal: "$500.00",
    shippingCost: "$9.99",
    tax: "$100.00",
    total: "$609.99",
  },
  decorators: [withLightTheme],
};

export const HighTaxDark: Story = {
  args: {
    subtotal: "$500.00",
    shippingCost: "$9.99",
    tax: "$100.00",
    total: "$609.99",
  },
  decorators: [withDarkTheme],
};

export const LargeDiscountLight: Story = {
  args: {
    promoStatus: "valid",
    promoDiscount: "$50.00",
    subtotal: "$200.00",
    shippingCost: "$4.99",
    tax: "$16.00",
    total: "$170.99",
  },
  decorators: [withLightTheme],
};

export const LargeDiscountDark: Story = {
  args: {
    promoStatus: "valid",
    promoDiscount: "$50.00",
    subtotal: "$200.00",
    shippingCost: "$4.99",
    tax: "$16.00",
    total: "$170.99",
  },
  decorators: [withDarkTheme],
};

export const ZeroTaxLight: Story = {
  args: {
    tax: "$0.00",
    subtotal: "$49.99",
    shippingCost: "Free",
    total: "$49.99",
  },
  decorators: [withLightTheme],
};

export const ZeroTaxDark: Story = {
  args: {
    tax: "$0.00",
    subtotal: "$49.99",
    shippingCost: "Free",
    total: "$49.99",
  },
  decorators: [withDarkTheme],
};

export const VeryHighTotalLight: Story = {
  args: {
    cartItems: ExpensiveCartItems,
    subtotal: "$8,499.99",
    shippingCost: "Free",
    tax: "$680.00",
    total: "$9,179.99",
  },
  decorators: [withLightTheme],
};

export const VeryHighTotalDark: Story = {
  args: {
    cartItems: ExpensiveCartItems,
    subtotal: "$8,499.99",
    shippingCost: "Free",
    tax: "$680.00",
    total: "$9,179.99",
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Checkout />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Checkout />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Checkout />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Checkout />
    </View>
  ),
};

export const LongItemVariantTextLight: Story = {
  args: {
    cartItems: [
      {
        id: "1",
        name: "Custom T-Shirt",
        variant:
          "Extra Large / Fluorescent Lime Green / With Custom Back Print / Organic Cotton",
        quantity: 1,
        price: "$39.99",
      },
    ],
  },
  decorators: [withLightTheme],
};

export const LongItemVariantTextDark: Story = {
  args: {
    cartItems: [
      {
        id: "1",
        name: "Custom T-Shirt",
        variant:
          "Extra Large / Fluorescent Lime Green / With Custom Back Print / Organic Cotton",
        quantity: 1,
        price: "$39.99",
      },
    ],
  },
  decorators: [withDarkTheme],
};

export const AllSectionsPopulatedLight: Story = {
  args: {
    promoStatus: "valid",
    promoCode: "SUMMER20",
    promoDiscount: "$20.00",
    address: {
      name: "Jane Smith",
      line1: "42 Maple Street",
      line2: "Flat 7",
      city: "London",
      postcode: "EC1A 1BB",
    },
    paymentMethod: { label: "Amex ····3782", icon: "💳", variant: "success" },
    subtotal: "$154.97",
    shippingCost: "$4.99",
    tax: "$12.40",
    total: "$152.36",
  },
  decorators: [withLightTheme],
};

export const AllSectionsPopulatedDark: Story = {
  args: {
    promoStatus: "valid",
    promoCode: "SUMMER20",
    promoDiscount: "$20.00",
    address: {
      name: "Jane Smith",
      line1: "42 Maple Street",
      line2: "Flat 7",
      city: "London",
      postcode: "EC1A 1BB",
    },
    paymentMethod: { label: "Amex ····3782", icon: "💳", variant: "success" },
    subtotal: "$154.97",
    shippingCost: "$4.99",
    tax: "$12.40",
    total: "$152.36",
  },
  decorators: [withDarkTheme],
};

export const MinimalCheckoutLight: Story = {
  args: {
    cartItems: [{ id: "1", name: "Item A", quantity: 1, price: "$10.00" }],
    subtotal: "$10.00",
    shippingCost: "$2.00",
    tax: "$0.80",
    total: "$12.80",
  },
  decorators: [withLightTheme],
};

export const MinimalCheckoutDark: Story = {
  args: {
    cartItems: [{ id: "1", name: "Item A", quantity: 1, price: "$10.00" }],
    subtotal: "$10.00",
    shippingCost: "$2.00",
    tax: "$0.80",
    total: "$12.80",
  },
  decorators: [withDarkTheme],
};

export const CurrencyFormatVariantsLight: Story = {
  args: {
    cartItems: [
      { id: "1", name: "Product A", quantity: 1, price: "€49.99" },
      { id: "2", name: "Product B", quantity: 2, price: "€19.99" },
    ],
    subtotal: "€89.97",
    shippingCost: "€5.99",
    tax: "€9.12",
    total: "€105.08",
  },
  decorators: [withLightTheme],
};

export const CurrencyFormatVariantsDark: Story = {
  args: {
    cartItems: [
      { id: "1", name: "Product A", quantity: 1, price: "€49.99" },
      { id: "2", name: "Product B", quantity: 2, price: "€19.99" },
    ],
    subtotal: "€89.97",
    shippingCost: "€5.99",
    tax: "€9.12",
    total: "€105.08",
  },
  decorators: [withDarkTheme],
};
