import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Alert } from "../../Alert/Alert";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { EmptyState } from "../../EmptyState/EmptyState";
import { FloatingActionButton } from "../../FloatingActionButton/FloatingActionButton";
import { Footer } from "../../Footer/Footer";
import { Pill } from "../../Pill/Pill";
import { ProgressBar } from "../../ProgressBar/ProgressBar";
import { Spinner } from "../../Spinner/Spinner";

export type GalleryItemType = "image" | "video";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info";

export interface GalleryItem {
  id: string;
  title: string;
  type: GalleryItemType;
  size?: string;
  date?: string;
  duration?: string;
  badge?: string;
  badgeVariant?: BadgeVariant;
}

export interface GalleryCategory {
  value: string;
  label: string;
  count?: number;
}

export interface GalleryProps {
  items?: GalleryItem[];
  categories?: GalleryCategory[];
  activeCategory?: string;
  isLoading?: boolean;
  isEmpty?: boolean;
  isUploading?: boolean;
  uploadProgress?: number;
  errorMessage?: string;
  onSelectItem?: (id: string) => void;
  onDeleteItem?: (id: string) => void;
  onUpload?: () => void;
  onCategoryChange?: (cat: string) => void;
}

const TYPE_ICON: Record<GalleryItemType, string> = {
  image: "🖼",
  video: "🎬",
};

const DEFAULT_ITEMS: GalleryItem[] = [
  { id: "1", title: "Beach Sunset", type: "image", size: "2.4 MB", date: "Apr 2026", badge: "New", badgeVariant: "primary" },
  { id: "2", title: "Product Demo", type: "video", size: "18.7 MB", date: "Apr 2026", duration: "0:42" },
  { id: "3", title: "Team Photo", type: "image", size: "4.1 MB", date: "Mar 2026" },
  { id: "4", title: "App Walkthrough", type: "video", size: "35.2 MB", date: "Mar 2026", duration: "2:15" },
  { id: "5", title: "Logo Design", type: "image", size: "1.2 MB", date: "Feb 2026" },
  { id: "6", title: "Office Tour", type: "image", size: "3.8 MB", date: "Feb 2026" },
];

const DEFAULT_CATEGORIES: GalleryCategory[] = [
  { value: "all", label: "All", count: 6 },
  { value: "images", label: "Images", count: 4 },
  { value: "videos", label: "Videos", count: 2 },
  { value: "shared", label: "Shared" },
];

export const Gallery = ({
  items,
  categories,
  activeCategory = "all",
  isLoading = false,
  isEmpty = false,
  isUploading = false,
  uploadProgress = 0,
  errorMessage,
  onSelectItem,
  onDeleteItem,
  onUpload,
  onCategoryChange,
}: GalleryProps) => {
  const itemList = items ?? DEFAULT_ITEMS;
  const catList = categories ?? DEFAULT_CATEGORIES;
  const showEmpty = isEmpty || (!isLoading && itemList.length === 0);

  return (
    <ScrollView style={styles.scroll}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Gallery</Text>
          {itemList.length > 0 ? (
            <Badge label={String(itemList.length)} variant="secondary" size="small" />
          ) : null}
        </View>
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
              key={cat.value}
              label={cat.count !== undefined ? `${cat.label} (${cat.count})` : cat.label}
              variant={activeCategory === cat.value ? "primary" : "default"}
              onPress={() => (onCategoryChange ?? (() => {}))(cat.value)}
            />
          ))}
        </ScrollView>
      ) : null}

      <Divider />

      {/* Upload progress */}
      {isUploading ? (
        <View style={styles.uploadRow}>
          <Spinner size="small" />
          <Text style={styles.uploadText}>Uploading…</Text>
          <ProgressBar
            value={uploadProgress}
            variant="primary"
            size="small"
            style={styles.uploadProgress}
          />
        </View>
      ) : null}

      {/* Error */}
      {errorMessage ? (
        <View style={styles.alertPadding}>
          <Alert variant="error" message={errorMessage} />
        </View>
      ) : null}

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading gallery…</Text>
        </View>
      ) : showEmpty ? (
        <View style={styles.emptyArea}>
          <EmptyState
            title="No media yet"
            description="Upload your first image or video to get started."
            icon="📷"
            actionLabel="Upload First Item"
            onAction={onUpload ?? (() => {})}
          />
        </View>
      ) : (
        <View style={styles.grid}>
          {itemList.map((item) => (
            <View key={item.id} style={styles.gridCell}>
              <View style={styles.cardElevated}>
                {/* Thumbnail */}
                <View style={styles.thumb}>
                  <Text style={styles.typeIcon}>{TYPE_ICON[item.type]}</Text>
                  {item.duration ? (
                    <View style={styles.durationBadge}>
                      <Badge label={item.duration} variant="secondary" size="small" />
                    </View>
                  ) : null}
                </View>

                {/* Item badge */}
                {item.badge ? (
                  <Badge
                    label={item.badge}
                    variant={item.badgeVariant ?? "secondary"}
                    size="small"
                    style={styles.itemBadge}
                  />
                ) : null}

                {/* Title */}
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {item.title}
                </Text>

                {/* Meta */}
                <View style={styles.metaRow}>
                  {item.size ? (
                    <Text style={styles.metaText}>{item.size}</Text>
                  ) : null}
                  {item.date ? (
                    <Text style={styles.metaText}>{item.date}</Text>
                  ) : null}
                </View>

                {/* Actions */}
                <View style={styles.cardActions}>
                  <Button
                    label="View"
                    onPress={() => (onSelectItem ?? (() => {}))(item.id)}
                    style={styles.viewBtn}
                  />
                  <Button
                    label="×"
                    onPress={() => (onDeleteItem ?? (() => {}))(item.id)}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* FAB */}
      <FloatingActionButton
        onPress={onUpload ?? (() => {})}
        icon="↑"
        position="bottom-right"
      />

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="Media stored securely" align="center" />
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
  uploadRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  uploadText: {
    fontSize: 13,
    color: "#8E8E93",
  },
  uploadProgress: {
    flex: 1,
  },
  alertPadding: {
    paddingHorizontal: 20,
    paddingTop: 8,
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
  thumb: {
    height: 100,
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    position: "relative",
  },
  typeIcon: {
    fontSize: 36,
  },
  durationBadge: {
    position: "absolute",
    bottom: 4,
    right: 4,
  },
  itemBadge: {
    alignSelf: "flex-start",
    marginBottom: 4,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    marginBottom: 8,
  },
  metaText: {
    fontSize: 11,
    color: "#8E8E93",
  },
  cardActions: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
  viewBtn: {
    flex: 1,
  },
  footerDivider: {
    marginTop: 80,
  },
});
