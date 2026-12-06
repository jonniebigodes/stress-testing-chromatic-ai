import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Card } from "../../Card/Card";
import { Divider } from "../../Divider/Divider";
import { Footer } from "../../Footer/Footer";
import { Header } from "../../Header/Header";
import { Spinner } from "../../Spinner/Spinner";

export interface FeaturedItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
  badgeVariant?:
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info";
}

export interface HomeProps {
  user?: { name: string; initials: string };
  featuredItems?: FeaturedItem[];
  notificationCount?: number;
  isLoading?: boolean;
  onNavigateToProfile?: () => void;
  onNavigateToDashboard?: () => void;
  onNavigateToSettings?: () => void;
  onLogin?: () => void;
  onPressItem?: (id: string) => void;
}

const DEFAULT_ITEMS: FeaturedItem[] = [
  {
    id: "1",
    title: "Analytics",
    description: "View your performance metrics and insights.",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "2",
    title: "Team",
    description: "Manage your team members and permissions.",
    badge: "3",
    badgeVariant: "error",
  },
  {
    id: "3",
    title: "Projects",
    description: "Track all your ongoing projects.",
    badge: "Active",
    badgeVariant: "success",
  },
];

export const Home = ({
  user,
  featuredItems,
  notificationCount = 0,
  isLoading = false,
  onNavigateToProfile,
  onNavigateToDashboard,
  onNavigateToSettings,
  onLogin,
}: HomeProps) => {
  const items = featuredItems ?? DEFAULT_ITEMS;

  return (
    <ScrollView style={styles.scroll}>
      <Header
        user={user ? { name: user.name } : undefined}
        onLogin={onLogin ?? (() => { })}
        onLogout={() => { }}
        onCreateAccount={() => { }}
      />

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          Welcome back{user ? `, ${user.name}` : ""}!
        </Text>
        <Text style={styles.heroSubtitle}>
          Here&apos;s what&apos;s happening today.
        </Text>
        {notificationCount > 0 ? (
          <Badge
            label={`${notificationCount} new notification${notificationCount !== 1 ? "s" : ""}`}
            variant="error"
            size="small"
            style={styles.notifBadge}
          />
        ) : null}
      </View>

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading…</Text>
        </View>
      ) : (
        <>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured</Text>
            <Button secondary size="small" label="See all" />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardList}
          >
            {items.map((item) => (
              <View key={item.id} style={styles.cardWrapper}>
                <Card
                  variant="elevated"
                  title={item.title}
                  content={item.description}
                />
                {item.badge ? (
                  <Badge
                    label={item.badge}
                    variant={item.badgeVariant ?? "primary"}
                    size="small"
                    style={styles.cardBadge}
                  />
                ) : null}
              </View>
            ))}
          </ScrollView>

          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionButtons}>
              <Button
                primary
                label="Go to Dashboard"
                onPress={onNavigateToDashboard}
                style={styles.fullWidth}
              />
              <Button
                secondary
                label="View Profile"
                onPress={onNavigateToProfile}
                style={styles.fullWidth}
              />
              <Button
                secondary
                label="Settings"
                onPress={onNavigateToSettings}
                style={styles.fullWidth}
              />
            </View>
          </View>
        </>
      )}

      <Divider style={styles.divider} />
      <Footer
        variant="bordered"
        text="Acme v1.0.0"
        subtext="© 2024 Acme Inc."
        align="center"
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#000000",
  },
  heroSubtitle: {
    fontSize: 16,
    color: "#8E8E93",
    marginTop: 4,
  },
  notifBadge: {
    marginTop: 8,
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
  sectionHeader: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 12,
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000000",
  },
  cardList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  cardWrapper: {
    width: 200,
  },
  cardBadge: {
    marginTop: 8,
  },
  quickActions: {
    paddingHorizontal: 20,
    paddingTop: 24,
    gap: 12,
  },
  actionButtons: {
    gap: 8,
  },
  fullWidth: {
    alignSelf: "stretch",
  },
  divider: {
    marginTop: 24,
  },
});
