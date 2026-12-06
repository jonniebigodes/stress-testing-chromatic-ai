import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Alert } from "../../Alert/Alert";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { Footer } from "../../Footer/Footer";
import { Spinner } from "../../Spinner/Spinner";

export interface CartLineItem {
  id: string;
  name: string;
  variant?: string;
  quantity: number;
  price: string;
}

export interface CheckoutAddress {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
}

export interface PaymentMethod {
  label: string;
  icon?: string;
  variant: "primary" | "secondary" | "success";
}

export interface CheckoutProps {
  cartItems?: CartLineItem[];
  promoCode?: string;
  promoStatus?: "idle" | "valid" | "invalid" | "loading";
  promoDiscount?: string;
  address?: CheckoutAddress;
  paymentMethod?: PaymentMethod;
  subtotal?: string;
  shippingCost?: string;
  tax?: string;
  total?: string;
  isLoading?: boolean;
  isSubmitting?: boolean;
  isSuccess?: boolean;
  errorMessage?: string;
  onApplyPromo?: (code: string) => void;
  onChangeAddress?: () => void;
  onChangePayment?: () => void;
  onPlaceOrder?: () => void;
  onContinueShopping?: () => void;
}

const DEFAULT_CART_ITEMS: CartLineItem[] = [
  { id: "1", name: "Running Shoes", variant: "Black / Size 10", quantity: 1, price: "$89.99" },
  { id: "2", name: "Graphic T-Shirt", variant: "Navy Blue / L", quantity: 2, price: "$24.99" },
  { id: "3", name: "Baseball Cap", quantity: 1, price: "$19.99" },
];

const DEFAULT_ADDRESS: CheckoutAddress = {
  name: "Jane Smith",
  line1: "42 Maple Street",
  city: "London",
  postcode: "EC1A 1BB",
};

const DEFAULT_PAYMENT: PaymentMethod = {
  label: "Visa ····4242",
  icon: "💳",
  variant: "primary",
};

export const Checkout = ({
  cartItems,
  promoCode,
  promoStatus = "idle",
  promoDiscount,
  address,
  paymentMethod,
  subtotal = "$154.97",
  shippingCost = "$4.99",
  tax = "$12.40",
  total = "$172.36",
  isLoading = false,
  isSubmitting = false,
  isSuccess = false,
  errorMessage,
  onApplyPromo,
  onChangeAddress,
  onChangePayment,
  onPlaceOrder,
  onContinueShopping,
}: CheckoutProps) => {
  const [promoInput, setPromoInput] = useState(promoCode ?? "");
  const items = cartItems ?? DEFAULT_CART_ITEMS;
  const addr = address ?? DEFAULT_ADDRESS;
  const payment = paymentMethod ?? DEFAULT_PAYMENT;

  return (
    <ScrollView style={styles.scroll}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Checkout</Text>
      </View>

      <Divider />

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading checkout…</Text>
        </View>
      ) : isSuccess ? (
        <View style={styles.section}>
          <Alert variant="success" title="Order Placed!" message="Your order has been confirmed. You'll receive a confirmation email shortly." />
          <Button
            label="Continue Shopping"
            onPress={onContinueShopping ?? (() => {})}
            style={styles.fullWidth}
          />
        </View>
      ) : (
        <>
          {/* Order Summary */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Order Summary</Text>
            {items.length === 0 ? (
              <Text style={styles.emptyCart}>Your cart is empty.</Text>
            ) : (
              items.map((item) => (
                <View key={item.id} style={styles.lineItem}>
                  <View style={styles.lineItemInfo}>
                    <Text style={styles.lineItemName}>{item.name}</Text>
                    {item.variant ? (
                      <Text style={styles.lineItemVariant}>{item.variant}</Text>
                    ) : null}
                  </View>
                  <View style={styles.lineItemRight}>
                    <Badge label={`×${item.quantity}`} variant="secondary" size="small" />
                    <Text style={styles.lineItemPrice}>{item.price}</Text>
                  </View>
                </View>
              ))
            )}
          </View>

          <Divider />

          {/* Promo Code */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Promo Code</Text>
            <View style={styles.promoRow}>
              <TextInput
                style={styles.promoInput}
                value={promoInput}
                onChangeText={setPromoInput}
                placeholder="Enter promo code"
                placeholderTextColor="#8E8E93"
                autoCapitalize="characters"
              />
              <Button
                label="Apply"
                onPress={() => (onApplyPromo ?? (() => {}))(promoInput)}
                style={styles.promoButton}
              />
            </View>
            {promoStatus === "loading" ? (
              <View style={styles.promoFeedback}>
                <Spinner size="small" />
              </View>
            ) : promoStatus === "valid" ? (
              <Alert variant="success" message={`Promo applied! You save ${promoDiscount ?? "some amount"}.`} />
            ) : promoStatus === "invalid" ? (
              <Alert variant="error" message="Invalid or expired promo code." />
            ) : null}
          </View>

          <Divider />

          {/* Delivery Address */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Delivery Address</Text>
            <View style={styles.cardOutlined}>
              <View style={styles.cardContentRow}>
                <View style={styles.cardContentFlex}>
                  <Text style={styles.addressName}>{addr.name}</Text>
                  <Text style={styles.addressLine}>{addr.line1}</Text>
                  {addr.line2 ? <Text style={styles.addressLine}>{addr.line2}</Text> : null}
                  <Text style={styles.addressLine}>{addr.city}, {addr.postcode}</Text>
                </View>
                <Button
                  label="Change"
                  onPress={onChangeAddress ?? (() => {})}
                />
              </View>
            </View>
          </View>

          <Divider />

          {/* Payment Method */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Payment</Text>
            <View style={styles.cardOutlined}>
              <View style={styles.cardContentRow}>
                <View style={styles.cardContentFlex}>
                  <View style={styles.paymentRow}>
                    {payment.icon ? (
                      <Text style={styles.paymentIcon}>{payment.icon}</Text>
                    ) : null}
                    <Badge label={payment.label} variant={payment.variant} />
                  </View>
                </View>
                <Button
                  label="Change"
                  onPress={onChangePayment ?? (() => {})}
                />
              </View>
            </View>
          </View>

          <Divider />

          {/* Cost Breakdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>{subtotal}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={styles.summaryValue}>{shippingCost}</Text>
            </View>
            {promoStatus === "valid" && promoDiscount ? (
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, styles.discountLabel]}>Discount</Text>
                <Text style={[styles.summaryValue, styles.discountValue]}>−{promoDiscount}</Text>
              </View>
            ) : null}
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tax</Text>
              <Text style={styles.summaryValue}>{tax}</Text>
            </View>
            <Divider style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{total}</Text>
            </View>
          </View>

          {/* Error */}
          {errorMessage ? (
            <View style={styles.section}>
              <Alert variant="error" message={errorMessage} />
            </View>
          ) : null}

          {/* CTA */}
          <View style={styles.ctaSection}>
            <Button
              primary
              label={isSubmitting ? "Placing Order…" : "Place Order"}
              onPress={onPlaceOrder ?? (() => {})}
              style={styles.fullWidth}
            />
            {isSubmitting ? (
              <View style={styles.submittingRow}>
                <Spinner size="small" />
              </View>
            ) : null}
          </View>
        </>
      )}

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="🔒 Secure checkout" align="center" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#000000",
  },
  loadingArea: {
    paddingVertical: 40,
    alignItems: "center",
    gap: 8,
  },
  loadingText: {
    color: "#8E8E93",
    fontSize: 14,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 12,
  },
  emptyCart: {
    color: "#8E8E93",
    fontSize: 14,
    textAlign: "center",
    paddingVertical: 16,
  },
  lineItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  lineItemInfo: {
    flex: 1,
  },
  lineItemName: {
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
  },
  lineItemVariant: {
    fontSize: 12,
    color: "#8E8E93",
    marginTop: 2,
  },
  lineItemRight: {
    alignItems: "flex-end",
    gap: 4,
  },
  lineItemPrice: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
  },
  promoRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
  },
  promoInput: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#000000",
  },
  promoButton: {
    flexShrink: 0,
  },
  promoFeedback: {
    alignItems: "center",
    paddingVertical: 8,
  },
  cardContentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  cardContentFlex: {
    flex: 1,
  },
  addressName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 2,
  },
  addressLine: {
    fontSize: 13,
    color: "#8E8E93",
    lineHeight: 18,
  },
  paymentRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  paymentIcon: {
    fontSize: 20,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  summaryLabel: {
    fontSize: 14,
    color: "#333333",
  },
  summaryValue: {
    fontSize: 14,
    color: "#333333",
  },
  discountLabel: {
    color: "#34C759",
  },
  discountValue: {
    color: "#34C759",
    fontWeight: "600",
  },
  summaryDivider: {
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000000",
  },
  totalValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000000",
  },
  cardOutlined: {
    borderWidth: 1,
    borderColor: "#D1D1D6",
    borderRadius: 8,
    padding: 16,
  },
  ctaSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
    gap: 8,
  },
  fullWidth: {
    width: "100%",
  },
  submittingRow: {
    alignItems: "center",
    paddingVertical: 4,
  },
  footerDivider: {
    marginTop: 16,
  },
});
