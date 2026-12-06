import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { EmptyState } from "../../EmptyState/EmptyState";
import { Footer } from "../../Footer/Footer";
import { Pagination } from "../../Pagination/Pagination";
import { Pill } from "../../Pill/Pill";
import { Spinner } from "../../Spinner/Spinner";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info";

export interface SearchFilter {
  value: string;
  label: string;
  count?: number;
}

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  badgeVariant?: BadgeVariant;
  meta?: string;
}

export interface SearchProps {
  initialQuery?: string;
  filters?: SearchFilter[];
  activeFilter?: string;
  results?: SearchResultItem[];
  totalResults?: number;
  currentPage?: number;
  totalPages?: number;
  isLoading?: boolean;
  isSearching?: boolean;
  hasSearched?: boolean;
  onSearch?: (query: string) => void;
  onFilterSelect?: (filter: string) => void;
  onSelectResult?: (id: string) => void;
  onPageChange?: (page: number) => void;
  onClearSearch?: () => void;
}

const DEFAULT_FILTERS: SearchFilter[] = [
  { value: "all", label: "All" },
  { value: "products", label: "Products", count: 42 },
  { value: "articles", label: "Articles", count: 18 },
  { value: "help", label: "Help", count: 9 },
  { value: "users", label: "Users", count: 5 },
];

const DEFAULT_RESULTS: SearchResultItem[] = [
  { id: "1", title: "Running Shoes Pro", subtitle: "Footwear · $129.99", badge: "In Stock", badgeVariant: "success", meta: "Product" },
  { id: "2", title: "How to Choose the Right Shoe Size", subtitle: "Sizing guide for all products", badge: "Guide", badgeVariant: "info", meta: "Article" },
  { id: "3", title: "Lightweight Hiking Boots", subtitle: "Footwear · $189.99", badge: "Sale", badgeVariant: "warning", meta: "Product" },
  { id: "4", title: "Return Policy for Footwear", subtitle: "Learn about our return process", meta: "Help" },
  { id: "5", title: "Compression Running Socks", subtitle: "Accessories · $24.99", badge: "New", badgeVariant: "primary", meta: "Product" },
];

export const Search = ({
  initialQuery,
  filters,
  activeFilter,
  results,
  totalResults,
  currentPage = 1,
  totalPages = 1,
  isLoading = false,
  isSearching = false,
  hasSearched = false,
  onSearch,
  onFilterSelect,
  onSelectResult,
  onPageChange,
  onClearSearch,
}: SearchProps) => {
  const [localQuery, setLocalQuery] = useState(initialQuery ?? "");
  const [localFilter, setLocalFilter] = useState(activeFilter ?? "all");
  const filterList = filters ?? DEFAULT_FILTERS;
  const resultList = results ?? (hasSearched ? DEFAULT_RESULTS : []);
  const total = totalResults ?? resultList.length;

  const handleFilterPress = (value: string) => {
    setLocalFilter(value);
    (onFilterSelect ?? (() => {}))(value);
  };

  const handleSearch = () => {
    (onSearch ?? (() => {}))(localQuery);
  };

  const handleClear = () => {
    setLocalQuery("");
    (onClearSearch ?? (() => {}))();
  };

  return (
    <ScrollView style={styles.scroll}>
      {/* Search bar */}
      <View style={styles.searchBarRow}>
        <TextInput
          style={styles.searchInput}
          value={localQuery}
          onChangeText={setLocalQuery}
          onSubmitEditing={handleSearch}
          placeholder="Search…"
          placeholderTextColor="#8E8E93"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
        {localQuery.length > 0 ? (
          <Button label="×" onPress={handleClear} />
        ) : null}
        <Button primary label="Search" onPress={handleSearch} />
      </View>

      {/* Filter pills */}
      {filterList.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsContainer}
          style={styles.pillsScroll}
        >
          {filterList.map((f) => (
            <Pill
              key={f.value}
              label={f.count !== undefined ? `${f.label} (${f.count})` : f.label}
              variant={localFilter === f.value ? "primary" : "default"}
              onPress={() => handleFilterPress(f.value)}
            />
          ))}
        </ScrollView>
      ) : null}

      <Divider />

      {/* Inline searching indicator */}
      {isSearching ? (
        <View style={styles.searchingRow}>
          <Spinner size="small" />
          <Text style={styles.searchingText}>Searching…</Text>
        </View>
      ) : null}

      {/* Loading */}
      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading…</Text>
        </View>
      ) : !hasSearched && !isSearching ? (
        /* Pre-search state */
        <View style={styles.emptyArea}>
          <EmptyState
            title="Search for anything"
            description="Type a query above and press Search."
            variant="search"
          />
        </View>
      ) : resultList.length === 0 && !isSearching ? (
        /* No results */
        <View style={styles.emptyArea}>
          <EmptyState
            title="No results found"
            description={localQuery ? `Nothing matched "${localQuery}".` : "Try a different search term."}
            variant="search"
          />
          <View style={styles.clearBtnRow}>
            <Button label="Clear Search" onPress={handleClear} />
          </View>
        </View>
      ) : (
        /* Results */
        <>
          <View style={styles.section}>
            <Text style={styles.resultsCount}>
              Showing {resultList.length} of {total.toLocaleString()} results
            </Text>
            {resultList.map((result, index) => (
              <View key={result.id} style={index > 0 ? styles.resultSpacing : undefined}>
                <View style={styles.cardOutlined}>
                  <View style={styles.resultRow}>
                    <View style={styles.resultContent}>
                      <Text style={styles.resultTitle}>{result.title}</Text>
                      {result.subtitle ? (
                        <Text style={styles.resultSubtitle}>{result.subtitle}</Text>
                      ) : null}
                      <View style={styles.resultMeta}>
                        {result.meta ? (
                          <Text style={styles.resultMetaText}>{result.meta}</Text>
                        ) : null}
                        {result.badge ? (
                          <Badge
                            label={result.badge}
                            variant={result.badgeVariant ?? "secondary"}
                            size="small"
                          />
                        ) : null}
                      </View>
                    </View>
                    <Button
                      label="View"
                      onPress={() => (onSelectResult ?? (() => {}))(result.id)}
                    />
                  </View>
                </View>
              </View>
            ))}
          </View>

          {totalPages > 1 ? (
            <View style={styles.paginationRow}>
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onChange={onPageChange ?? (() => {})}
              />
            </View>
          ) : null}
        </>
      )}

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="Search results are updated in real time" align="center" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  searchBarRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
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
  searchingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  searchingText: {
    color: "#8E8E93",
    fontSize: 14,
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
    alignItems: "center",
  },
  clearBtnRow: {
    marginTop: 16,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  resultsCount: {
    fontSize: 13,
    color: "#8E8E93",
    marginBottom: 12,
  },
  resultSpacing: {
    marginTop: 10,
  },
  cardOutlined: {
    borderWidth: 1,
    borderColor: "#D1D1D6",
    borderRadius: 8,
    padding: 16,
  },
  resultRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  resultContent: {
    flex: 1,
    gap: 4,
  },
  resultTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000000",
  },
  resultSubtitle: {
    fontSize: 13,
    color: "#8E8E93",
  },
  resultMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  resultMetaText: {
    fontSize: 12,
    color: "#8E8E93",
  },
  paginationRow: {
    paddingHorizontal: 20,
    paddingTop: 16,
    alignItems: "center",
  },
  footerDivider: {
    marginTop: 16,
  },
});
