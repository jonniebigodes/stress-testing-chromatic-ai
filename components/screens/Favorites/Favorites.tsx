import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { EmptyState } from "../../EmptyState/EmptyState";
import { Footer } from "../../Footer/Footer";
import { Pill } from "../../Pill/Pill";
import { Spinner } from "../../Spinner/Spinner";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info";

export interface FavoriteItem {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  category: string;
  badge?: string;
  badgeVariant?: BadgeVariant;
  inCart?: boolean;
}

export interface FavoritesProps {
  items?: FavoriteItem[];
  categories?: string[];
  activeCategory?: string;
  isLoading?: boolean;
  isEmpty?: boolean;
  onRemove?: (id: string) => void;
  onAddToCart?: (id: string) => void;
  onCategoryChange?: (cat: string) => void;
  onClearAll?: () => void;
}

const DEFAULT_ITEMS: FavoriteItem[] = [
  { id: "1", name: "Running Shoes", price: "$129.99", originalPrice: "$159.99", category: "Footwear", badge: "Sale", badgeVariant: "warning" },
  { id: "2", name: "Cotton T-Shirt", price: "$24.99", category: "Clothing" },
  { id: "3", name: "Leather Belt", price: "$39.99", category: "Accessories", badge: "New", badgeVariant: "primary" },
  { id: "4", name: "Hiking Boots", price: "$189.99", category: "Footwear", inCart: true },
  { id: "5", name: "Wool Sweater", price: "$79.99", originalPrice: "$99.99", category: "Clothing", badge: "Sale", badgeVariant: "warning" },
  { id: "6", name: "Sunglasses", price: "$59.99", category: "Accessories" },
];

const DEFAULT_CATEGORIES: string[] = ["All", "Clothing", "Footwear", "Accessories"];

export const Favorites = ({
  items,
  categories,
  activeCategory = "All",
  isLoading = false,
  isEmpty = false,
  onRemove,
  onAddToCart,
  onCategoryChange,
  onClearAll,
}: FavoritesProps) => {
  const itemList = items ?? DEFAULT_ITEMS;
  const catList = categories ?? DEFAULT_CATEGORIES;
  const showEmpty = isEmpty || (!isLoading && itemList.length === 0);

  return (
    <ScrollView style={styles.scroll}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Favorites</Text>
          {itemList.length > 0 ? (
            <Badge label={String(itemList.length)} variant="secondary" size="small" />
          ) : null}
        </View>
        {itemList.length > 0 ? (
          <Button label="Clear All" onPress={onClearAll ?? (() => {})} />
        ) : null}
      </View>

      {/* Category pills */}
      {catList.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsContainer}
          style={styles.pillsScroll}
        >
          {catList.map((cat) => (
            <Pill
              key={cat}
              label={cat}
              variant={activeCategory === cat ? "primary" : "default"}
              onPress={() => (onCategoryChange ?? (() => {}))(cat)}
            />
          ))}
        </ScrollView>
      ) : null}

      <Divider />

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading favorites…</Text>
        </View>
      ) : showEmpty ? (
        <View style={styles.emptyArea}>
          <EmptyState
            title="No favorites yet"
            description="Items you save will appear here."
            icon="♡"
            actionLabel="Start Shopping"
            onAction={() => {}}
          />
        </View>
      ) : (
        <View style={styles.grid}>
          {itemList.map((item) => (
            <View key={item.id} style={styles.gridCell}>
              <View style={styles.cardElevated}>
                {/* Image placeholder */}
                <View style={styles.cardImage}>
                  <Text style={styles.cardImageText}>🛍</Text>
                </View>

                {/* Badge */}
                {item.badge ? (
                  <Badge
                    label={item.badge}
                    variant={item.badgeVariant ?? "secondary"}
                    size="small"
                    style={styles.itemBadge}
                  />
                ) : null}

                {/* Name */}
                <Text style={styles.itemName} numberOfLines={2}>
                  {item.name}
                </Text>

                {/* Price */}
                <View style={styles.priceRow}>
                  <Text style={styles.itemPrice}>{item.price}</Text>
                  {item.originalPrice ? (
                    <Text style={styles.originalPrice}>{item.originalPrice}</Text>
                  ) : null}
                </View>

                {/* Actions */}
                <View style={styles.cardActions}>
                  <Button
                    primary={!item.inCart}
                    label={item.inCart ? "In Cart ✓" : "Add to Cart"}
                    onPress={() => (onAddToCart ?? (() => {}))(item.id)}
                    style={styles.cartBtn}
                  />
                  <Button
                    label="×"
                    onPress={() => (onRemove ?? (() => {}))(item.id)}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>
      )}

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="Prices may change over time" align="center" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#000000",
  },
  pillsScroll: {
    marginBottom: 4,
  },
  pillsContainer: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 8,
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
  emptyArea: {
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  gridCell: {
    width: "47%",
  },
  cardElevated: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImage: {
    height: 120,
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  cardImageText: {
    fontSize: 40,
  },
  itemBadge: {
    alignSelf: "flex-start",
    marginBottom: 6,
  },
  itemName: {
    fontSize: 13,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 4,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000000",
  },
  originalPrice: {
    fontSize: 12,
    color: "#8E8E93",
    textDecorationLine: "line-through",
  },
  cardActions: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
  cartBtn: {
    flex: 1,
  },
  footerDivider: {
    marginTop: 16,
  },
});
