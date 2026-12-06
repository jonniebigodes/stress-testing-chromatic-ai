import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Avatar } from "../../Avatar/Avatar";
import { Badge } from "../../Badge/Badge";
import { Card } from "../../Card/Card";
import { Divider } from "../../Divider/Divider";
import { Footer } from "../../Footer/Footer";
import { ProgressBar } from "../../ProgressBar/ProgressBar";
import { Rating } from "../../Rating/Rating";
import { Spinner } from "../../Spinner/Spinner";
import { Tabs } from "../../Tabs/Tabs";

export interface MetricItem {
  id: string;
  label: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
}

export interface ProgressItem {
  id: string;
  label: string;
  value: number;
  variant: "primary" | "success" | "warning" | "error";
}

export interface ActivityItem {
  id: string;
  title: string;
  time: string;
  badge: string;
  badgeVariant:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "error"
    | "info";
}

export interface RatingBreakdownItem {
  id: string;
  /** Star level (1–5) */
  stars: number;
  /** Number of reviews at this star level */
  count: number;
  /** Percentage of total reviews (0–100) */
  percentage: number;
  variant: "primary" | "success" | "warning" | "error";
}

export interface ReviewItem {
  id: string;
  author: string;
  initials: string;
  /** Star rating left by this reviewer (1–5) */
  rating: number;
  comment: string;
  time: string;
  badge: string;
  badgeVariant:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "error"
    | "info";
}

export interface DashboardProps {
  user?: { name: string; initials: string };
  metrics?: MetricItem[];
  progressItems?: ProgressItem[];
  activityFeed?: ActivityItem[];
  activeTab?: string;
  isLoading?: boolean;
  onTabChange?: (tab: string) => void;
  onRefresh?: () => void;
  onNavigateToProfile?: () => void;
  /** Average star rating shown on the Rating tab (0–5) */
  averageRating?: number;
  /** Total number of reviews shown on the Rating tab */
  totalReviews?: number;
  /** Per-star breakdown shown on the Rating tab */
  ratingBreakdown?: RatingBreakdownItem[];
  /** Recent reviews shown on the Rating tab */
  recentReviews?: ReviewItem[];
}

const DEFAULT_METRICS: MetricItem[] = [
  { id: "1", label: "Revenue", value: "$24,500", change: "+12%", changeType: "positive" },
  { id: "2", label: "Users", value: "1,284", change: "+5%", changeType: "positive" },
  { id: "3", label: "Orders", value: "340", change: "-3%", changeType: "negative" },
  { id: "4", label: "Bounce Rate", value: "42%", change: "0%", changeType: "neutral" },
];

const DEFAULT_PROGRESS: ProgressItem[] = [
  { id: "1", label: "Sales Target", value: 75, variant: "success" },
  { id: "2", label: "Support Tickets", value: 45, variant: "warning" },
  { id: "3", label: "Server Load", value: 88, variant: "error" },
  { id: "4", label: "Marketing Reach", value: 60, variant: "primary" },
];

const DEFAULT_ACTIVITY: ActivityItem[] = [
  { id: "1", title: "New user registered", time: "2m ago", badge: "New", badgeVariant: "primary" },
  { id: "2", title: "Order #1042 completed", time: "15m ago", badge: "Done", badgeVariant: "success" },
  { id: "3", title: "Server alert triggered", time: "1h ago", badge: "Alert", badgeVariant: "error" },
  { id: "4", title: "Report generated", time: "3h ago", badge: "Info", badgeVariant: "info" },
];

const DEFAULT_AVERAGE_RATING = 4.2;
const DEFAULT_TOTAL_REVIEWS = 500;

const DEFAULT_RATING_BREAKDOWN: RatingBreakdownItem[] = [
  { id: "5", stars: 5, count: 320, percentage: 64, variant: "success" },
  { id: "4", stars: 4, count: 125, percentage: 25, variant: "primary" },
  { id: "3", stars: 3, count: 35, percentage: 7, variant: "warning" },
  { id: "2", stars: 2, count: 15, percentage: 3, variant: "warning" },
  { id: "1", stars: 1, count: 5, percentage: 1, variant: "error" },
];

const DEFAULT_REVIEWS: ReviewItem[] = [
  { id: "1", author: "Jane D.", initials: "JD", rating: 5, comment: "Absolutely love this app!", time: "2h ago", badge: "Verified", badgeVariant: "success" },
  { id: "2", author: "Mark T.", initials: "MT", rating: 4, comment: "Great experience, minor bugs.", time: "5h ago", badge: "Verified", badgeVariant: "success" },
  { id: "3", author: "Sara K.", initials: "SK", rating: 3, comment: "Decent but needs improvement.", time: "1d ago", badge: "Unverified", badgeVariant: "secondary" },
  { id: "4", author: "Tom B.", initials: "TB", rating: 2, comment: "Too many crashes lately.", time: "2d ago", badge: "Flagged", badgeVariant: "error" },
];

const TABS = [
  { value: "overview", label: "Overview" },
  { value: "analytics", label: "Analytics" },
  { value: "reports", label: "Reports" },
  { value: "rating", label: "Rating" },
];

export const Dashboard = ({
  user,
  metrics,
  progressItems,
  activityFeed,
  activeTab = "overview",
  isLoading = false,
  onTabChange,
  averageRating,
  totalReviews,
  ratingBreakdown,
  recentReviews,
}: DashboardProps) => {
  const mItems = metrics ?? DEFAULT_METRICS;
  const pItems = progressItems ?? DEFAULT_PROGRESS;
  const aItems = activityFeed ?? DEFAULT_ACTIVITY;
  const avgRating = averageRating ?? DEFAULT_AVERAGE_RATING;
  const totalRvw = totalReviews ?? DEFAULT_TOTAL_REVIEWS;
  const rbItems = ratingBreakdown ?? DEFAULT_RATING_BREAKDOWN;
  const rvItems = recentReviews ?? DEFAULT_REVIEWS;

  return (
    <ScrollView style={styles.scroll}>
      <View style={styles.topRow}>
        <Text style={styles.greeting}>
          Good morning{user ? `, ${user.name}` : ""}!
        </Text>
        {user ? (
          <Avatar label={user.initials} size="small" />
        ) : null}
      </View>

      <Tabs
        tabs={TABS}
        activeTab={activeTab}
        onChange={onTabChange ?? (() => {})}
        variant="underline"
        style={styles.tabs}
      />
      <Divider />

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading dashboard…</Text>
        </View>
      ) : activeTab === "rating" ? (
        <>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Overall Rating</Text>
            <View style={styles.ratingCard}>
              <Text style={styles.ratingScore}>{avgRating.toFixed(1)}</Text>
              <Rating
                value={avgRating}
                readOnly
                size="medium"
                style={styles.ratingStars}
              />
              <Text style={styles.totalReviews}>
                Based on {totalRvw.toLocaleString()} reviews
              </Text>
            </View>
          </View>

          {rbItems.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Rating Breakdown</Text>
              <View style={styles.progressList}>
                {rbItems.map((item) => (
                  <View key={item.id} style={styles.progressRow}>
                    <View style={styles.progressLabelRow}>
                      <Text style={styles.progressLabel}>
                        {item.stars} ★
                      </Text>
                      <Text style={styles.progressValue}>{item.count}</Text>
                    </View>
                    <ProgressBar
                      value={item.percentage}
                      variant={item.variant}
                      size="small"
                      style={styles.progressBar}
                    />
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {rvItems.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Reviews</Text>
              <View>
                {rvItems.map((review, index) => (
                  <View key={review.id}>
                    {index > 0 ? <Divider /> : null}
                    <View style={styles.reviewRow}>
                      <Avatar
                        label={review.initials}
                        size="small"
                        shape="circle"
                      />
                      <View style={styles.reviewContent}>
                        <View style={styles.reviewHeader}>
                          <Text style={styles.reviewAuthor}>{review.author}</Text>
                          <Badge
                            label={review.badge}
                            variant={review.badgeVariant}
                            size="small"
                          />
                        </View>
                        <Rating
                          value={review.rating}
                          readOnly
                          size="small"
                          style={styles.reviewRating}
                        />
                        <Text style={styles.reviewComment}>{review.comment}</Text>
                        <Text style={styles.reviewTime}>{review.time}</Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ) : null}
        </>
      ) : (
        <>
          {mItems.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Key Metrics</Text>
              <View style={styles.metricsGrid}>
                {mItems.map((m) => (
                  <View key={m.id} style={styles.metricCell}>
                    <Card variant="elevated">
                      <Text style={styles.metricValue}>{m.value}</Text>
                      <Text style={styles.metricLabel}>{m.label}</Text>
                      <Badge
                        label={m.change}
                        variant={
                          m.changeType === "positive"
                            ? "success"
                            : m.changeType === "negative"
                              ? "error"
                              : "secondary"
                        }
                        size="small"
                        style={styles.metricBadge}
                      />
                    </Card>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {pItems.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Progress</Text>
              <View style={styles.progressList}>
                {pItems.map((p) => (
                  <View key={p.id} style={styles.progressRow}>
                    <View style={styles.progressLabelRow}>
                      <Text style={styles.progressLabel}>{p.label}</Text>
                      <Text style={styles.progressValue}>{p.value}%</Text>
                    </View>
                    <ProgressBar
                      value={p.value}
                      variant={p.variant}
                      size="small"
                      style={styles.progressBar}
                    />
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {aItems.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Activity</Text>
              <View>
                {aItems.map((a, index) => (
                  <View key={a.id}>
                    {index > 0 ? <Divider /> : null}
                    <View style={styles.activityRow}>
                      <View style={styles.activityInfo}>
                        <Text style={styles.activityTitle}>{a.title}</Text>
                        <Text style={styles.activityTime}>{a.time}</Text>
                      </View>
                      <Badge
                        label={a.badge}
                        variant={a.badgeVariant}
                        size="small"
                      />
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ) : null}
        </>
      )}

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="Last updated: just now" align="center" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  greeting: {
    fontSize: 22,
    fontWeight: "900",
    color: "#000000",
    flex: 1,
  },
  tabs: {
    paddingHorizontal: 12,
    marginBottom: 4,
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
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  metricCell: {
    width: "47%",
  },
  metricValue: {
    fontSize: 24,
    fontWeight: "900",
    color: "#000000",
  },
  metricLabel: {
    fontSize: 12,
    color: "#8E8E93",
    marginTop: 2,
  },
  metricBadge: {
    marginTop: 6,
  },
  progressList: {
    gap: 12,
  },
  progressRow: {
    gap: 4,
  },
  progressLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressLabel: {
    fontSize: 14,
    color: "#333333",
  },
  progressValue: {
    fontSize: 14,
    color: "#8E8E93",
  },
  progressBar: {
    width: "100%",
  },
  activityRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  activityInfo: {
    flex: 1,
    marginRight: 12,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
  },
  activityTime: {
    fontSize: 12,
    color: "#8E8E93",
    marginTop: 2,
  },
  ratingCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ratingScore: {
    fontSize: 56,
    fontWeight: "900",
    color: "#000000",
    lineHeight: 64,
  },
  ratingStars: {
    alignSelf: "center",
  },
  totalReviews: {
    fontSize: 13,
    color: "#8E8E93",
    marginTop: 4,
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
  reviewTime: {
    fontSize: 12,
    color: "#8E8E93",
    marginTop: 2,
  },
  footerDivider: {
    marginTop: 16,
  },
});
