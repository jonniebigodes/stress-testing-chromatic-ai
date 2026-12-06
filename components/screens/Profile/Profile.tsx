import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Avatar } from "../../Avatar/Avatar";
import { Button } from "../../Button/Button";
import { Card } from "../../Card/Card";
import { Divider } from "../../Divider/Divider";
import { Pill } from "../../Pill/Pill";
import { Spinner } from "../../Spinner/Spinner";

export interface ProfileUser {
  name: string;
  email: string;
  initials: string;
  bio?: string;
  joinDate?: string;
  role?: string;
}

export interface ProfileStats {
  posts: number;
  followers: number;
  following: number;
}

export interface ProfileProps {
  user?: ProfileUser;
  isLoading?: boolean;
  isEditing?: boolean;
  stats?: ProfileStats;
  onEdit?: () => void;
  onSave?: () => void;
  onCancel?: () => void;
  onLogout?: () => void;
  onNavigateToSettings?: () => void;
}

const DEFAULT_USER: ProfileUser = {
  name: "Jane Doe",
  email: "jane@example.com",
  initials: "JD",
  bio: "Product designer passionate about user experience and accessibility.",
  joinDate: "January 2023",
  role: "Designer",
};

const DEFAULT_STATS: ProfileStats = {
  posts: 42,
  followers: 1280,
  following: 156,
};

const formatNumber = (n: number): string => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
};

export const Profile = ({
  user,
  isLoading = false,
  isEditing = false,
  stats,
  onEdit,
  onSave,
  onCancel,
  onLogout,
  onNavigateToSettings,
}: ProfileProps) => {
  const u = user ?? DEFAULT_USER;
  const s = stats ?? DEFAULT_STATS;

  if (isLoading) {
    return (
      <View style={styles.loadingRoot}>
        <Spinner size="large" />
        <Text style={styles.loadingText}>Loading profile…</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll}>
      <View style={styles.avatarSection}>
        <Avatar
          label={u.initials}
          size="xlarge"
          shape="circle"
          backgroundColor="#007AFF"
        />
        <Text style={styles.name}>{u.name}</Text>
        {u.role ? (
          <Pill
            label={u.role}
            variant="primary"
            size="small"
            style={styles.rolePill}
          />
        ) : null}
        <Text style={styles.email}>{u.email}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBlock}>
          <Text style={styles.statNumber}>{formatNumber(s.followers)}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <Divider orientation="vertical" style={styles.statDivider} />
        <View style={styles.statBlock}>
          <Text style={styles.statNumber}>{formatNumber(s.following)}</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
        <Divider orientation="vertical" style={styles.statDivider} />
        <View style={styles.statBlock}>
          <Text style={styles.statNumber}>{formatNumber(s.posts)}</Text>
          <Text style={styles.statLabel}>Posts</Text>
        </View>
      </View>

      <View style={styles.editRow}>
        {isEditing ? (
          <View style={styles.editButtons}>
            <Button
              primary
              label="Save Changes"
              onPress={onSave}
              style={styles.flex1}
            />
            <Button
              secondary
              label="Cancel"
              onPress={onCancel}
              style={styles.flex1}
            />
          </View>
        ) : (
          <Button
            secondary
            label="Edit Profile"
            onPress={onEdit}
            style={styles.fullWidth}
          />
        )}
      </View>

      {u.bio ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Card variant="outlined" content={u.bio} />
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <Divider />
        {u.joinDate ? (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Member since</Text>
            <Text style={styles.detailValue}>{u.joinDate}</Text>
          </View>
        ) : null}
        <Divider />
        <Button
          secondary
          size="small"
          label="Settings"
          onPress={onNavigateToSettings}
          style={styles.settingsButton}
        />
      </View>

      <View style={styles.dangerZone}>
        <Button
          backgroundColor="#FF3B30"
          label="Log Out"
          onPress={onLogout}
          style={styles.fullWidth}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  loadingRoot: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 60,
    alignItems: "center",
    gap: 16,
  },
  loadingText: {
    color: "#8E8E93",
    fontSize: 14,
  },
  avatarSection: {
    alignItems: "center",
    paddingTop: 32,
    paddingBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
    marginTop: 12,
  },
  rolePill: {
    marginTop: 6,
  },
  email: {
    fontSize: 14,
    color: "#8E8E93",
    marginTop: 4,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#E5E5EA",
  },
  statBlock: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000000",
  },
  statLabel: {
    fontSize: 12,
    color: "#8E8E93",
    marginTop: 2,
  },
  statDivider: {
    height: 40,
    alignSelf: "center",
  },
  editRow: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  editButtons: {
    flexDirection: "row",
    gap: 8,
  },
  flex1: {
    flex: 1,
  },
  fullWidth: {
    alignSelf: "stretch",
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000000",
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: "#8E8E93",
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
  },
  settingsButton: {
    marginTop: 4,
  },
  dangerZone: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
  },
});
