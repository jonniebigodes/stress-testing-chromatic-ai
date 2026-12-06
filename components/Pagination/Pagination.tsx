import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface PaginationProps {
  /** Total number of pages */
  totalPages: number;
  /** Currently active page (1-based) */
  currentPage: number;
  /** Callback when a page is selected */
  onChange?: (page: number) => void;
  /** Visual variant */
  variant?: "default" | "outlined" | "minimal";
  /** Size of page buttons */
  size?: "small" | "medium" | "large";
  /** Show first («) and last (») jump buttons */
  showFirstLast?: boolean;
  /** Maximum number of page buttons visible before ellipsis is used */
  maxVisible?: number;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

function buildPageNumbers(total: number, current: number, maxVisible: number): (number | "…")[] {
  if (total <= maxVisible) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "…")[] = [];
  const half = Math.floor((maxVisible - 2) / 2);
  let start = Math.max(2, current - half);
  let end = Math.min(total - 1, current + half);

  if (current - half <= 2) end = Math.min(total - 1, maxVisible - 1);
  if (current + half >= total - 1) start = Math.max(2, total - maxVisible + 2);

  pages.push(1);
  if (start > 2) pages.push("…");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("…");
  pages.push(total);

  return pages;
}

/** Pagination component for navigating through paged content */
export const Pagination = ({
  totalPages,
  currentPage,
  onChange,
  variant = "default",
  size = "medium",
  showFirstLast = false,
  maxVisible = 5,
  style,
}: PaginationProps) => {
  if (totalPages <= 0) return null;

  const pages = buildPageNumbers(totalPages, currentPage, maxVisible);
  const sizeStyle = sizeStyles[size];
  const fontSize = FONT_SIZES[size];

  const handlePress = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onChange?.(page);
  };

  const renderPageButton = (page: number | "…", idx: number) => {
    if (page === "…") {
      return (
        <View key={`ellipsis-${idx}`} style={[styles.button, sizeStyle, styles.ellipsisButton]}>
          <Text style={[styles.ellipsisText, { fontSize }]}>…</Text>
        </View>
      );
    }

    const isActive = page === currentPage;
    const activeBtn = activeButtonStyles[variant];
    const activeText = activeTextStyles[variant];

    return (
      <Pressable
        key={page}
        onPress={() => handlePress(page)}
        style={[
          styles.button,
          sizeStyle,
          variantButtonStyles[variant],
          isActive && activeBtn,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Page ${page}`}
        accessibilityState={{ selected: isActive }}
      >
        <Text
          style={[
            styles.pageText,
            { fontSize },
            variantTextStyles[variant],
            isActive && activeText,
          ]}
        >
          {page}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, style]}>
      {showFirstLast && (
        <Pressable
          onPress={() => handlePress(1)}
          disabled={currentPage === 1}
          style={[styles.button, sizeStyle, variantButtonStyles[variant], currentPage === 1 && styles.navDisabled]}
        >
          <Text style={[styles.navText, { fontSize }, currentPage === 1 && styles.navDisabledText]}>«</Text>
        </Pressable>
      )}

      <Pressable
        onPress={() => handlePress(currentPage - 1)}
        disabled={currentPage === 1}
        style={[styles.button, sizeStyle, variantButtonStyles[variant], currentPage === 1 && styles.navDisabled]}
        accessibilityRole="button"
        accessibilityLabel="Previous page"
      >
        <Text style={[styles.navText, { fontSize }, currentPage === 1 && styles.navDisabledText]}>‹</Text>
      </Pressable>

      {pages.map(renderPageButton)}

      <Pressable
        onPress={() => handlePress(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={[styles.button, sizeStyle, variantButtonStyles[variant], currentPage === totalPages && styles.navDisabled]}
        accessibilityRole="button"
        accessibilityLabel="Next page"
      >
        <Text style={[styles.navText, { fontSize }, currentPage === totalPages && styles.navDisabledText]}>›</Text>
      </Pressable>

      {showFirstLast && (
        <Pressable
          onPress={() => handlePress(totalPages)}
          disabled={currentPage === totalPages}
          style={[styles.button, sizeStyle, variantButtonStyles[variant], currentPage === totalPages && styles.navDisabled]}
        >
          <Text style={[styles.navText, { fontSize }, currentPage === totalPages && styles.navDisabledText]}>»</Text>
        </Pressable>
      )}
    </View>
  );
};

const FONT_SIZES: Record<NonNullable<PaginationProps["size"]>, number> = {
  small: 11,
  medium: 13,
  large: 15,
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    flexWrap: "wrap",
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  ellipsisButton: {
    opacity: 0.5,
  },
  ellipsisText: {
    color: "#8E8E93",
  },
  pageText: {
    fontWeight: "500",
    color: "#8E8E93",
  },
  navText: {
    fontWeight: "500",
    color: "#8E8E93",
    fontSize: 16,
  },
  navDisabled: {
    opacity: 0.3,
  },
  navDisabledText: {
    color: "#C7C7CC",
  },
});

const sizeStyles = StyleSheet.create({
  small: { width: 28, height: 28 },
  medium: { width: 36, height: 36 },
  large: { width: 44, height: 44 },
});

const variantButtonStyles = StyleSheet.create({
  default: { backgroundColor: "transparent" },
  outlined: { borderWidth: 1, borderColor: "#E5E5EA" },
  minimal: { backgroundColor: "transparent" },
});

const activeButtonStyles = StyleSheet.create({
  default: { backgroundColor: "#007AFF" },
  outlined: { borderWidth: 1, borderColor: "#007AFF", backgroundColor: "transparent" },
  minimal: { backgroundColor: "transparent" },
});

const variantTextStyles = StyleSheet.create({
  default: { color: "#8E8E93" },
  outlined: { color: "#8E8E93" },
  minimal: { color: "#8E8E93" },
});

const activeTextStyles = StyleSheet.create({
  default: { color: "#FFFFFF", fontWeight: "700" },
  outlined: { color: "#007AFF", fontWeight: "700" },
  minimal: { color: "#007AFF", fontWeight: "700" },
});
