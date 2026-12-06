import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { EmptyState } from "../../EmptyState/EmptyState";
import { Footer } from "../../Footer/Footer";
import { Pill } from "../../Pill/Pill";
import { Spinner } from "../../Spinner/Spinner";

export type NotificationType = "order" | "promo" | "system" | "social";
export type NotificationFilter = "all" | "unread" | "orders" | "promos" | "system";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info";

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  time: string;
  read: boolean;
  badge?: string;
  badgeVariant?: BadgeVariant;
}

export interface NotificationsProps {
  notifications?: NotificationItem[];
  unreadCount?: number;
  isLoading?: boolean;
  isEmpty?: boolean;
  filterType?: NotificationFilter;
  onMarkAllRead?: () => void;
  onDismiss?: (id: string) => void;
  onPress?: (id: string) => void;
  onFilterChange?: (filter: string) => void;
}

const TYPE_BADGE_VARIANT: Record<NotificationType, BadgeVariant> = {
  order: "primary",
  promo: "success",
  system: "secondary",
  social: "info",
};

const TYPE_LABEL: Record<NotificationType, string> = {
  order: "Order",
  promo: "Promo",
  system: "System",
  social: "Social",
};

const FILTER_OPTIONS: { value: NotificationFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "orders", label: "Orders" },
  { value: "promos", label: "Promos" },
  { value: "system", label: "System" },
];

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "1",
    type: "order",
    title: "Order Shipped!",
    body: "Your order #10042 has been dispatched and is on its way.",
    time: "5m ago",
    read: false,
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "2",
    type: "promo",
    title: "20% Off This Weekend",
    body: "Use code WEEKEND20 at checkout for 20% off your next order.",
    time: "2h ago",
    read: false,
    badge: "Sale",
    badgeVariant: "success",
  },
  {
    id: "3",
    type: "system",
    title: "App Update Available",
    body: "Version 2.4.1 is available with bug fixes and performance improvements.",
    time: "1d ago",
    read: true,
    badge: "Update",
    badgeVariant: "secondary",
  },
  {
    id: "4",
    type: "social",
    title: "Jane liked your review",
    body: "Your review of Running Shoes received a like from Jane D.",
    time: "2d ago",
    read: true,
  },
  {
    id: "5",
    type: "order",
    title: "Order Delivered",
    body: "Your order #10038 has been delivered. Enjoy your purchase!",
    time: "3d ago",
    read: true,
    badge: "Done",
    badgeVariant: "success",
  },
  {
    id: "6",
    type: "system",
    title: "Password Changed",
    body: "Your account password was successfully updated.",
    time: "5d ago",
    read: true,
  },
];

export const Notifications = ({
  notifications,
  unreadCount,
  isLoading = false,
  isEmpty = false,
  filterType = "all",
  onMarkAllRead,
  onDismiss,
  onPress,
  onFilterChange,
}: NotificationsProps) => {
  const notifList = notifications ?? DEFAULT_NOTIFICATIONS;
  const unread = unreadCount ?? notifList.filter((n) => !n.read).length;
  const showEmpty = isEmpty || (!isLoading && notifList.length === 0);

  return (
    <ScrollView style={styles.scroll}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Notifications</Text>
          {unread > 0 ? (
            <Badge label={String(unread > 99 ? "99+" : unread)} variant="error" size="small" />
          ) : null}
        </View>
        <Button
          label="Mark All Read"
          onPress={onMarkAllRead ?? (() => { })}
        />
      </View>

      {/* Filter pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.pillsContainer}
        style={styles.pillsScroll}
      >
        {FILTER_OPTIONS.map((opt) => (
          <Pill
            key={opt.value}
            label={opt.label}
            variant={filterType === opt.value ? "primary" : "default"}
            onPress={() => (onFilterChange ?? (() => { }))(opt.value)}
          />
        ))}
      </ScrollView>

      <Divider />

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading notifications…</Text>
        </View>
      ) : showEmpty ? (
        <View style={styles.emptyArea}>
          <EmptyState
            title="All caught up!"
            description="No notifications to show right now."
            icon="🔔"
          />
        </View>
      ) : (
        <View>
          {notifList.map((n, index) => (
            <View key={n.id}>
              {index > 0 ? <Divider /> : null}
              <View style={[styles.notifRow, n.read ? styles.notifRead : styles.notifUnread]}>
                <View style={styles.notifContent}>
                  <View style={styles.notifTopRow}>
                    <Badge
                      label={TYPE_LABEL[n.type]}
                      variant={n.badgeVariant ?? TYPE_BADGE_VARIANT[n.type]}
                      size="small"
                    />
                    <Text style={styles.notifTime}>{n.time}</Text>
                  </View>
                  <Text style={styles.notifTitle}>{n.title}</Text>
                  {n.body ? (
                    <Text style={styles.notifBody}>{n.body}</Text>
                  ) : null}
                </View>
                <Button
                  label="×"
                  onPress={() => (onDismiss ?? (() => { }))(n.id)}
                />
              </View>
            </View>
          ))}
        </View>
      )}

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="Notifications are retained for 30 days" align="center" />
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
    marginBottom: 8,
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
  notifRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  notifRead: {
    backgroundColor: "#FFFFFF",
  },
  notifUnread: {
    backgroundColor: "#F0F7FF",
    borderLeftWidth: 3,
    borderLeftColor: "#007AFF",
  },
  notifContent: {
    flex: 1,
    gap: 4,
  },
  notifTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },
  notifTime: {
    fontSize: 12,
    color: "#8E8E93",
  },
  notifTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
  },
  notifBody: {
    fontSize: 13,
    color: "#8E8E93",
    lineHeight: 18,
  },
  footerDivider: {
    marginTop: 16,
  },
});
