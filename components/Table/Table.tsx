import { useMemo, useState, type ReactNode } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

/** Definition for a single table column */
export interface TableColumn<T = Record<string, unknown>> {
  /** Unique key identifying this column; maps to a property on the row object */
  key: string;
  /** Text label displayed in the column header */
  header: string;
  /** Whether pressing the column header sorts the table by this column */
  sortable?: boolean;
  /** Fixed pixel width for the column (default: 120) */
  width?: number;
  /** Horizontal alignment of cell content */
  align?: "left" | "center" | "right";
  /** Custom renderer for cell content; receives the raw value, full row, and row index */
  render?: (value: unknown, row: T, rowIndex: number) => ReactNode;
}

/** Direction of column sort */
export type SortDirection = "asc" | "desc";

export interface TableProps<T extends { id: string }> {
  /** Column definitions */
  columns: TableColumn<T>[];
  /** Array of row data (each row must have a unique string `id`) */
  data: T[];
  /** Add a leading checkbox column for per-row selection */
  selectable?: boolean;
  /** Controlled set of selected row IDs */
  selectedRows?: string[];
  /** Called when the selection set changes */
  onSelectionChange?: (selectedIds: string[]) => void;
  /** Enable client-side pagination */
  paginated?: boolean;
  /** Number of rows shown per page (default: 5) */
  pageSize?: number;
  /** Controlled current page index (0-based) */
  currentPage?: number;
  /** Called when the user navigates to a different page */
  onPageChange?: (page: number) => void;
  /** Controlled sort column key */
  sortKey?: string;
  /** Controlled sort direction */
  sortDirection?: SortDirection;
  /** Called when the user presses a sortable column header */
  onSort?: (key: string, direction: SortDirection) => void;
  /** Visual style variant */
  variant?: "default" | "striped" | "bordered";
  /** Replace the row area with a loading indicator */
  loading?: boolean;
  /** Message displayed when data is empty */
  emptyMessage?: string;
  /** Optional caption shown above the table */
  caption?: string;
  /** Custom style for the outermost container */
  style?: StyleProp<ViewStyle>;
}

const CHECKBOX_CELL_WIDTH = 48;
const DEFAULT_COL_WIDTH = 120;

/** Grid-based data table with sortable columns, pagination, and row selection */
export const Table = <T extends { id: string }>({
  columns,
  data,
  selectable = false,
  selectedRows,
  onSelectionChange,
  paginated = false,
  pageSize = 5,
  currentPage,
  onPageChange,
  sortKey: controlledSortKey,
  sortDirection: controlledSortDir,
  onSort,
  variant = "default",
  loading = false,
  emptyMessage = "No data to display",
  caption,
  style,
}: TableProps<T>) => {
  const [internalSortKey, setInternalSortKey] = useState<string | undefined>(
    undefined
  );
  const [internalSortDir, setInternalSortDir] = useState<SortDirection>("asc");
  const [internalPage, setInternalPage] = useState(0);
  const [internalSelection, setInternalSelection] = useState<string[]>([]);

  const activeSortKey =
    controlledSortKey !== undefined ? controlledSortKey : internalSortKey;
  const activeSortDir =
    controlledSortDir !== undefined ? controlledSortDir : internalSortDir;
  const activePage =
    currentPage !== undefined ? currentPage : internalPage;
  const activeSelection =
    selectedRows !== undefined ? selectedRows : internalSelection;

  const handleSort = (key: string) => {
    const newDir: SortDirection =
      activeSortKey === key && activeSortDir === "asc" ? "desc" : "asc";
    if (controlledSortKey === undefined) {
      setInternalSortKey(key);
      setInternalSortDir(newDir);
      if (paginated && currentPage === undefined) {
        setInternalPage(0);
      }
    }
    onSort?.(key, newDir);
  };

  const handlePageChange = (page: number) => {
    if (currentPage === undefined) {
      setInternalPage(page);
    }
    onPageChange?.(page);
  };

  const handleRowSelect = (id: string) => {
    const next = activeSelection.includes(id)
      ? activeSelection.filter((s) => s !== id)
      : [...activeSelection, id];
    if (selectedRows === undefined) {
      setInternalSelection(next);
    }
    onSelectionChange?.(next);
  };

  const handleSelectAll = () => {
    const allIds = data.map((r) => r.id);
    const allChecked =
      allIds.length > 0 && allIds.every((id) => activeSelection.includes(id));
    const next = allChecked ? [] : allIds;
    if (selectedRows === undefined) {
      setInternalSelection(next);
    }
    onSelectionChange?.(next);
  };

  const sortedData = useMemo(() => {
    if (!activeSortKey) return data;
    return [...data].sort((a, b) => {
      const av = (a as Record<string, unknown>)[activeSortKey];
      const bv = (b as Record<string, unknown>)[activeSortKey];
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === "number" && typeof bv === "number") {
        return activeSortDir === "asc" ? av - bv : bv - av;
      }
      const as = String(av).toLowerCase();
      const bs = String(bv).toLowerCase();
      const cmp = as < bs ? -1 : as > bs ? 1 : 0;
      return activeSortDir === "asc" ? cmp : -cmp;
    });
  }, [data, activeSortKey, activeSortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const visibleData = paginated
    ? sortedData.slice(activePage * pageSize, (activePage + 1) * pageSize)
    : sortedData;

  const allSelected =
    data.length > 0 && data.every((r) => activeSelection.includes(r.id));
  const someSelected =
    !allSelected && data.some((r) => activeSelection.includes(r.id));

  return (
    <View style={[styles.container, style]}>
      {caption ? <Text style={styles.caption}>{caption}</Text> : null}

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Header row */}
          <View
            style={[
              styles.headerRow,
              variant === "bordered" && styles.borderedHeaderRow,
            ]}
          >
            {selectable && (
              <TouchableOpacity
                style={[styles.cell, styles.checkboxCell]}
                onPress={handleSelectAll}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    (allSelected || someSelected) && styles.checkboxActive,
                  ]}
                >
                  {allSelected && <Text style={styles.checkmark}>✓</Text>}
                  {someSelected && <Text style={styles.checkmark}>−</Text>}
                </View>
              </TouchableOpacity>
            )}

            {columns.map((col) => (
              <TouchableOpacity
                key={col.key}
                style={[
                  styles.cell,
                  styles.headerCell,
                  { width: col.width ?? DEFAULT_COL_WIDTH },
                  col.sortable && styles.sortableHeader,
                ]}
                onPress={() => col.sortable && handleSort(col.key)}
                activeOpacity={col.sortable ? 0.7 : 1}
                disabled={!col.sortable}
              >
                <View
                  style={[
                    styles.headerContent,
                    col.align === "right" && styles.justifyEnd,
                    col.align === "center" && styles.justifyCenter,
                  ]}
                >
                  <Text style={styles.headerText} numberOfLines={1}>
                    {col.header}
                  </Text>
                  {col.sortable && (
                    <Text
                      style={
                        activeSortKey === col.key
                          ? styles.sortActive
                          : styles.sortInactive
                      }
                    >
                      {activeSortKey === col.key
                        ? activeSortDir === "asc"
                          ? " ↑"
                          : " ↓"
                        : " ⇅"}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Body */}
          {loading ? (
            <View style={styles.stateContainer}>
              <Text style={styles.stateText}>Loading…</Text>
            </View>
          ) : visibleData.length === 0 ? (
            <View style={styles.stateContainer}>
              <Text style={styles.stateText}>{emptyMessage}</Text>
            </View>
          ) : (
            visibleData.map((row, rowIndex) => {
              const isSelected = activeSelection.includes(row.id);
              const isOdd = rowIndex % 2 !== 0;
              return (
                <View
                  key={row.id}
                  style={[
                    styles.row,
                    variant === "striped" && isOdd && styles.stripedOddRow,
                    variant === "bordered" && styles.borderedRow,
                    isSelected && styles.selectedRow,
                  ]}
                >
                  {selectable && (
                    <TouchableOpacity
                      style={[styles.cell, styles.checkboxCell]}
                      onPress={() => handleRowSelect(row.id)}
                      activeOpacity={0.7}
                    >
                      <View
                        style={[
                          styles.checkbox,
                          isSelected && styles.checkboxActive,
                        ]}
                      >
                        {isSelected && (
                          <Text style={styles.checkmark}>✓</Text>
                        )}
                      </View>
                    </TouchableOpacity>
                  )}

                  {columns.map((col) => {
                    const rawValue = (row as Record<string, unknown>)[col.key];
                    return (
                      <View
                        key={col.key}
                        style={[
                          styles.cell,
                          { width: col.width ?? DEFAULT_COL_WIDTH },
                          col.align === "right" && styles.alignItemsEnd,
                          col.align === "center" && styles.alignItemsCenter,
                        ]}
                      >
                        {col.render ? (
                          col.render(rawValue, row, rowIndex)
                        ) : (
                          <Text
                            style={[
                              styles.cellText,
                              col.align === "right" && styles.textRight,
                              col.align === "center" && styles.textCenter,
                            ]}
                            numberOfLines={1}
                          >
                            {rawValue != null ? String(rawValue) : "—"}
                          </Text>
                        )}
                      </View>
                    );
                  })}
                </View>
              );
            })
          )}
        </View>
      </ScrollView>

      {/* Pagination controls */}
      {paginated && !loading && (
        <View style={styles.pagination}>
          <Text style={styles.paginationInfo}>
            {sortedData.length === 0
              ? "No rows"
              : `${activePage * pageSize + 1}–${Math.min(
                  (activePage + 1) * pageSize,
                  sortedData.length
                )} of ${sortedData.length}`}
          </Text>
          <View style={styles.paginationControls}>
            <TouchableOpacity
              style={[
                styles.pageBtn,
                activePage === 0 && styles.pageBtnDisabled,
              ]}
              onPress={() => handlePageChange(activePage - 1)}
              disabled={activePage === 0}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.pageBtnText,
                  activePage === 0 && styles.pageBtnTextDisabled,
                ]}
              >
                ‹ Prev
              </Text>
            </TouchableOpacity>
            <Text style={styles.pageIndicator}>
              {activePage + 1} / {totalPages}
            </Text>
            <TouchableOpacity
              style={[
                styles.pageBtn,
                activePage >= totalPages - 1 && styles.pageBtnDisabled,
              ]}
              onPress={() => handlePageChange(activePage + 1)}
              disabled={activePage >= totalPages - 1}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.pageBtnText,
                  activePage >= totalPages - 1 && styles.pageBtnTextDisabled,
                ]}
              >
                Next ›
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E5EA",
    backgroundColor: "#FFFFFF",
  },
  caption: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3C3C43",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },

  // Header
  headerRow: {
    flexDirection: "row",
    backgroundColor: "#F5F5F5",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  borderedHeaderRow: {
    borderBottomWidth: 2,
    borderBottomColor: "#D1D1D6",
  },
  headerCell: {
    backgroundColor: "#F5F5F5",
  },
  sortableHeader: {
    backgroundColor: "#EFEFEF",
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#3C3C43",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  sortActive: {
    fontSize: 12,
    color: "#007AFF",
    fontWeight: "700",
  },
  sortInactive: {
    fontSize: 12,
    color: "#C7C7CC",
  },

  // Rows
  row: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  stripedOddRow: {
    backgroundColor: "#F9F9FB",
  },
  borderedRow: {
    borderBottomColor: "#E5E5EA",
  },
  selectedRow: {
    backgroundColor: "#EBF5FF",
  },

  // Cells
  cell: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: "center",
    minHeight: 48,
  },
  checkboxCell: {
    width: CHECKBOX_CELL_WIDTH,
    paddingHorizontal: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  cellText: {
    fontSize: 14,
    color: "#333333",
  },
  textRight: {
    textAlign: "right",
  },
  textCenter: {
    textAlign: "center",
  },

  // Alignment helpers for custom-render cells
  alignItemsEnd: {
    alignItems: "flex-end",
  },
  alignItemsCenter: {
    alignItems: "center",
  },
  justifyEnd: {
    justifyContent: "flex-end",
  },
  justifyCenter: {
    justifyContent: "center",
  },

  // Checkbox
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#C7C7CC",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  checkboxActive: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
    lineHeight: 14,
  },

  // Empty / Loading
  stateContainer: {
    paddingVertical: 32,
    paddingHorizontal: 16,
    alignItems: "center",
    minWidth: 200,
  },
  stateText: {
    fontSize: 14,
    color: "#8E8E93",
  },

  // Pagination
  pagination: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#E5E5EA",
    backgroundColor: "#FAFAFA",
  },
  paginationInfo: {
    fontSize: 12,
    color: "#8E8E93",
  },
  paginationControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  pageBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: "#007AFF",
  },
  pageBtnDisabled: {
    backgroundColor: "#E5E5EA",
  },
  pageBtnText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  pageBtnTextDisabled: {
    color: "#8E8E93",
  },
  pageIndicator: {
    fontSize: 12,
    color: "#3C3C43",
    minWidth: 36,
    textAlign: "center",
  },
});
