import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Alert } from "../../Alert/Alert";
import { Avatar } from "../../Avatar/Avatar";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { Footer } from "../../Footer/Footer";
import { Rating } from "../../Rating/Rating";
import { Spinner } from "../../Spinner/Spinner";
import { Tabs } from "../../Tabs/Tabs";

export type ProductAvailability = "in_stock" | "low_stock" | "out_of_stock";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductInfo {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviewCount: number;
  availability: ProductAvailability;
  description: string;
  specs?: ProductSpec[];
}

export interface ProductReview {
  id: string;
  author: string;
  initials: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface ShippingDetail {
  id: string;
  label: string;
  value: string;
}

export interface ProductDetailProps {
  product?: ProductInfo;
  reviews?: ProductReview[];
  shippingDetails?: ShippingDetail[];
  activeTab?: "details" | "reviews" | "shipping";
  quantity?: number;
  isLoading?: boolean;
  isAddingToCart?: boolean;
  addedToCart?: boolean;
  errorMessage?: string;
  onTabChange?: (tab: string) => void;
  onQuantityChange?: (qty: number) => void;
  onAddToCart?: () => void;
  onAddToFavorites?: () => void;
  onBack?: () => void;
}

const AVAILABILITY_BADGE: Record<
  ProductAvailability,
  { label: string; variant: "success" | "warning" | "error" }
> = {
  in_stock: { label: "In Stock", variant: "success" },
  low_stock: { label: "Low Stock", variant: "warning" },
  out_of_stock: { label: "Out of Stock", variant: "error" },
};

const PRODUCT_TABS = [
  { value: "details", label: "Details" },
  { value: "reviews", label: "Reviews" },
  { value: "shipping", label: "Shipping" },
];

const DEFAULT_PRODUCT: ProductInfo = {
  id: "1",
  name: "Premium Running Shoes",
  price: "$129.99",
  originalPrice: "$159.99",
  rating: 4.3,
  reviewCount: 247,
  availability: "in_stock",
  description:
    "Engineered for performance and comfort, these running shoes feature a lightweight mesh upper, responsive foam midsole, and durable rubber outsole. Perfect for daily training and race day alike.",
  specs: [
    { label: "Material", value: "Mesh + Synthetic" },
    { label: "Weight", value: "280g (UK 8)" },
    { label: "Drop", value: "8mm" },
    { label: "SKU", value: "RS-PRO-BLK-8" },
  ],
};

const DEFAULT_REVIEWS: ProductReview[] = [
  {
    id: "1",
    author: "Alice M.",
    initials: "AM",
    rating: 5,
    comment: "Best running shoes I've owned. Super comfortable from day one.",
    date: "5 Apr 2026",
    verified: true,
  },
  {
    id: "2",
    author: "Bob K.",
    initials: "BK",
    rating: 4,
    comment: "Great shoes, a little narrow for wide feet but otherwise excellent.",
    date: "28 Mar 2026",
    verified: true,
  },
  {
    id: "3",
    author: "Carol P.",
    initials: "CP",
    rating: 3,
    comment: "Decent quality but took a while to break in. Worth the price.",
    date: "10 Mar 2026",
    verified: false,
  },
];

const DEFAULT_SHIPPING: ShippingDetail[] = [
  { id: "1", label: "Standard Delivery", value: "3–5 business days · Free over $50" },
  { id: "2", label: "Express Delivery", value: "1–2 business days · $9.99" },
  { id: "3", label: "Returns", value: "Free returns within 30 days" },
];

export const ProductDetail = ({
  product,
  reviews,
  shippingDetails,
  activeTab = "details",
  quantity = 1,
  isLoading = false,
  isAddingToCart = false,
  addedToCart = false,
  errorMessage,
  onTabChange,
  onQuantityChange,
  onAddToCart,
  onAddToFavorites,
  onBack,
}: ProductDetailProps) => {
  const prod = product ?? DEFAULT_PRODUCT;
  const reviewList = reviews ?? DEFAULT_REVIEWS;
  const shipping = shippingDetails ?? DEFAULT_SHIPPING;
  const specs = prod.specs ?? [];
  const avail = AVAILABILITY_BADGE[prod.availability];

  return (
    <ScrollView style={styles.scroll}>
      {/* Back button */}
      <View style={styles.backRow}>
        <Button label="← Back" onPress={onBack ?? (() => {})} />
      </View>

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading product…</Text>
        </View>
      ) : (
        <>
          {/* Image placeholder */}
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imagePlaceholderText}>Product Image</Text>
          </View>

          {/* Product header */}
          <View style={styles.section}>
            <Text style={styles.productName}>{prod.name}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.price}>{prod.price}</Text>
              {prod.originalPrice ? (
                <Text style={styles.originalPrice}>{prod.originalPrice}</Text>
              ) : null}
            </View>
            <Badge label={avail.label} variant={avail.variant} style={styles.availBadge} />
            <View style={styles.ratingRow}>
              <Rating value={prod.rating} readOnly size="small" />
              <Text style={styles.reviewCount}>({prod.reviewCount} reviews)</Text>
            </View>
          </View>

          {/* Quantity + Add to Cart */}
          <View style={styles.actionSection}>
            <View style={styles.quantityRow}>
              <Button
                label="−"
                onPress={() => (onQuantityChange ?? (() => {}))(Math.max(1, quantity - 1))}
              />
              <Text style={styles.quantityText}>{quantity}</Text>
              <Button
                label="+"
                onPress={() => (onQuantityChange ?? (() => {}))(Math.min(99, quantity + 1))}
              />
            </View>
            <Button
              primary
              label={isAddingToCart ? "Adding…" : "Add to Cart"}
              onPress={onAddToCart ?? (() => {})}
              style={styles.addToCartBtn}
            />
            <Button
              label="♡"
              onPress={onAddToFavorites ?? (() => {})}
            />
          </View>

          {/* Feedback */}
          {addedToCart ? (
            <View style={styles.section}>
              <Alert variant="success" message="Added to cart successfully!" />
            </View>
          ) : null}
          {errorMessage ? (
            <View style={styles.section}>
              <Alert variant="error" message={errorMessage} />
            </View>
          ) : null}

          <Divider />

          {/* Tabs */}
          <Tabs
            tabs={PRODUCT_TABS}
            activeTab={activeTab}
            onChange={onTabChange ?? (() => {})}
            variant="underline"
            style={styles.tabs}
          />
          <Divider />

          {/* Tab content */}
          {activeTab === "details" ? (
            <View style={styles.section}>
              <Text style={styles.description}>{prod.description}</Text>
              {specs.length > 0 ? (
                <View style={styles.specsTable}>
                  {specs.map((spec, index) => (
                    <View key={spec.label}>
                      {index > 0 ? <Divider /> : null}
                      <View style={styles.specRow}>
                        <Text style={styles.specLabel}>{spec.label}</Text>
                        <Text style={styles.specValue}>{spec.value}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              ) : null}
            </View>
          ) : activeTab === "reviews" ? (
            <View style={styles.section}>
              {reviewList.length === 0 ? (
                <Text style={styles.emptyReviews}>No reviews yet. Be the first to review!</Text>
              ) : (
                reviewList.map((review, index) => (
                  <View key={review.id}>
                    {index > 0 ? <Divider /> : null}
                    <View style={styles.reviewRow}>
                      <Avatar label={review.initials} size="small" shape="circle" />
                      <View style={styles.reviewContent}>
                        <View style={styles.reviewHeader}>
                          <Text style={styles.reviewAuthor}>{review.author}</Text>
                          {review.verified ? (
                            <Badge label="Verified" variant="success" size="small" />
                          ) : (
                            <Badge label="Unverified" variant="secondary" size="small" />
                          )}
                        </View>
                        <Rating value={review.rating} readOnly size="small" style={styles.reviewRating} />
                        <Text style={styles.reviewComment}>{review.comment}</Text>
                        <Text style={styles.reviewDate}>{review.date}</Text>
                      </View>
                    </View>
                  </View>
                ))
              )}
            </View>
          ) : (
            <View style={styles.section}>
              {shipping.map((detail, index) => (
                <View key={detail.id}>
                  {index > 0 ? <Divider /> : null}
                  <View style={styles.shippingRow}>
                    <Text style={styles.shippingLabel}>{detail.label}</Text>
                    <Text style={styles.shippingValue}>{detail.value}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </>
      )}

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="30-day returns · Secure payment" align="center" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  backRow: {
    paddingHorizontal: 20,
    paddingTop: 16,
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
  imagePlaceholder: {
    height: 240,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  imagePlaceholderText: {
    color: "#8E8E93",
    fontSize: 14,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  productName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: "900",
    color: "#000000",
  },
  originalPrice: {
    fontSize: 16,
    color: "#8E8E93",
    textDecorationLine: "line-through",
  },
  availBadge: {
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  reviewCount: {
    fontSize: 13,
    color: "#8E8E93",
  },
  actionSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
    minWidth: 24,
    textAlign: "center",
  },
  addToCartBtn: {
    flex: 1,
  },
  tabs: {
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: "#333333",
    lineHeight: 22,
    marginBottom: 16,
  },
  specsTable: {
    marginTop: 8,
  },
  specRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  specLabel: {
    fontSize: 14,
    color: "#8E8E93",
    fontWeight: "500",
  },
  specValue: {
    fontSize: 14,
    color: "#000000",
    textAlign: "right",
    flex: 1,
    marginLeft: 12,
  },
  emptyReviews: {
    color: "#8E8E93",
    fontSize: 14,
    textAlign: "center",
    paddingVertical: 24,
  },
  reviewRow: {
    flexDirection: "row",
    paddingVertical: 12,
    gap: 12,
  },
  reviewContent: {
    flex: 1,
    gap: 4,
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  reviewAuthor: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
  },
  reviewRating: {
    marginVertical: 2,
  },
  reviewComment: {
    fontSize: 13,
    color: "#333333",
    lineHeight: 18,
  },
  reviewDate: {
    fontSize: 12,
    color: "#8E8E93",
    marginTop: 2,
  },
  shippingRow: {
    paddingVertical: 12,
    gap: 4,
  },
  shippingLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
  },
  shippingValue: {
    fontSize: 13,
    color: "#8E8E93",
    lineHeight: 18,
  },
  footerDivider: {
    marginTop: 16,
  },
});
