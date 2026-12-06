import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Alert } from "../../Alert/Alert";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { EmptyState } from "../../EmptyState/EmptyState";
import { Footer } from "../../Footer/Footer";
import { Spinner } from "../../Spinner/Spinner";

export type OrderStatus = "processing" | "shipped" | "delivered" | "cancelled" | "refunded";

export interface OrderLinePreview {
  id: string;
  name: string;
  qty: number;
}

export interface OrderItem {
  id: string;
  orderNumber: string;
  date: string;
  status: OrderStatus;
  itemCount: number;
  total: string;
  items?: OrderLinePreview[];
}

export interface OrderHistoryProps {
  orders?: OrderItem[];
  isLoading?: boolean;
  isEmpty?: boolean;
  errorMessage?: string;
  onReorder?: (orderId: string) => void;
  onViewDetails?: (orderId: string) => void;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

const STATUS_BADGE_VARIANT: Record<
  OrderStatus,
  "primary" | "secondary" | "success" | "warning" | "error"
> = {
  processing: "warning",
  shipped: "primary",
  delivered: "success",
  cancelled: "secondary",
  refunded: "error",
};

const STATUS_LABEL: Record<OrderStatus, string> = {
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

const DEFAULT_ORDERS: OrderItem[] = [
  {
    id: "1",
    orderNumber: "#10042",
    date: "10 Apr 2026",
    status: "delivered",
    itemCount: 3,
    total: "$154.97",
    items: [
      { id: "a", name: "Running Shoes", qty: 1 },
      { id: "b", name: "Graphic T-Shirt", qty: 2 },
      { id: "c", name: "Baseball Cap", qty: 1 },
    ],
  },
  {
    id: "2",
    orderNumber: "#10041",
    date: "05 Apr 2026",
    status: "shipped",
    itemCount: 1,
    total: "$89.99",
    items: [{ id: "a", name: "Wireless Headphones", qty: 1 }],
  },
  {
    id: "3",
    orderNumber: "#10038",
    date: "28 Mar 2026",
    status: "processing",
    itemCount: 2,
    total: "$44.98",
  },
  {
    id: "4",
    orderNumber: "#10031",
    date: "14 Mar 2026",
    status: "cancelled",
    itemCount: 1,
    total: "$19.99",
  },
  {
    id: "5",
    orderNumber: "#10027",
    date: "02 Mar 2026",
    status: "refunded",
    itemCount: 4,
    total: "$210.50",
  },
];

export const OrderHistory = ({
  orders,
  isLoading = false,
  isEmpty = false,
  errorMessage,
  onReorder,
  onViewDetails,
  onLoadMore,
  hasMore = false,
}: OrderHistoryProps) => {
  const orderList = orders ?? DEFAULT_ORDERS;
  const showEmpty = isEmpty || (!isLoading && orderList.length === 0);

  return (
    <ScrollView style={styles.scroll}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Order History</Text>
        {!isLoading && orderList.length > 0 ? (
          <Badge label={String(orderList.length)} variant="secondary" size="small" />
        ) : null}
      </View>

      <Divider />

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading orders…</Text>
        </View>
      ) : (
        <>
          {errorMessage ? (
            <View style={styles.section}>
              <Alert variant="error" message={errorMessage} />
            </View>
          ) : null}

          {showEmpty ? (
            <View style={styles.emptyArea}>
              <EmptyState
                title="No orders yet"
                description="Your completed orders will appear here."
                icon="📦"
                actionLabel="Start Shopping"
                onAction={() => {}}
              />
            </View>
          ) : (
            <View style={styles.section}>
              {orderList.map((order, index) => (
                <View key={order.id} style={index > 0 ? styles.cardSpacing : undefined}>
                  <View style={styles.cardElevated}>
                    {/* Order number + status */}
                    <View style={styles.orderTopRow}>
                      <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                      <Badge
                        label={STATUS_LABEL[order.status]}
                        variant={STATUS_BADGE_VARIANT[order.status]}
                        size="small"
                      />
                    </View>

                    {/* Date + item count */}
                    <View style={styles.orderMetaRow}>
                      <Text style={styles.orderDate}>{order.date}</Text>
                      <Text style={styles.orderItemCount}>
                        {order.itemCount} {order.itemCount === 1 ? "item" : "items"}
                      </Text>
                    </View>

                    {/* Item previews */}
                    {order.items && order.items.length > 0 ? (
                      <View style={styles.previewList}>
                        <Divider style={styles.previewDivider} />
                        {order.items.slice(0, 3).map((item) => (
                          <Text key={item.id} style={styles.previewItem}>
                            {item.qty}× {item.name}
                          </Text>
                        ))}
                      </View>
                    ) : null}

                    {/* Total + actions */}
                    <View style={styles.orderFooterRow}>
                      <Text style={styles.orderTotal}>{order.total}</Text>
                      <View style={styles.orderActions}>
                        <Button
                          label="Reorder"
                          onPress={() => (onReorder ?? (() => {}))(order.id)}
                        />
                        <Button
                          primary
                          label="Details"
                          onPress={() => (onViewDetails ?? (() => {}))(order.id)}
                        />
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}

          {hasMore && !showEmpty ? (
            <View style={styles.loadMoreSection}>
              <Button
                label="Load More"
                onPress={onLoadMore ?? (() => {})}
                style={styles.fullWidth}
              />
            </View>
          ) : null}
        </>
      )}

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="All orders are final sale" align="center" />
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
    alignItems: "center",
    gap: 8,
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
  emptyArea: {
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  cardSpacing: {
    marginTop: 12,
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
  orderTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000000",
  },
  orderMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 13,
    color: "#8E8E93",
  },
  orderItemCount: {
    fontSize: 13,
    color: "#8E8E93",
  },
  previewList: {
    marginTop: 4,
    gap: 4,
  },
  previewDivider: {
    marginBottom: 8,
  },
  previewItem: {
    fontSize: 13,
    color: "#333333",
  },
  orderFooterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000000",
  },
  orderActions: {
    flexDirection: "row",
    gap: 8,
  },
  loadMoreSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  fullWidth: {
    width: "100%",
  },
  footerDivider: {
    marginTop: 16,
  },
});
