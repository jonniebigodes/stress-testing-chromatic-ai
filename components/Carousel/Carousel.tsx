import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleProp,
  ViewStyle,
} from "react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export interface CarouselItemType {
  /** Unique identifier */
  id: string;
  /** Content rendered inside the slide */
  content: ReactNode;
}

export interface CarouselProps {
  /** Ordered list of slides */
  items: CarouselItemType[];
  /** Controlled active slide index (0-based) */
  activeIndex?: number;
  /** Called when the active slide changes */
  onChange?: (index: number) => void;
  /** Automatically advance slides on a timer */
  autoPlay?: boolean;
  /** Milliseconds between auto-advances (default 3000) */
  autoPlayInterval?: number;
  /** Loop seamlessly from the last slide back to the first */
  infinite?: boolean;
  /** Render position indicators below the slides */
  showIndicators?: boolean;
  /** Style of the position indicators */
  indicatorVariant?: "dots" | "bars" | "numbers";
  /** Visual treatment applied to each slide */
  variant?: "default" | "card" | "compact";
  /** Height of the slide viewport in logical pixels */
  height?: number;
  /** Extra style for the outermost container */
  style?: StyleProp<ViewStyle>;
}

/* ──────────────────────────────────────────────────────────────────
   Indicator sub-component
   ────────────────────────────────────────────────────────────────── */

interface IndicatorsProps {
  count: number;
  activeIndex: number;
  variant: NonNullable<CarouselProps["indicatorVariant"]>;
}

function Indicators({ count, activeIndex, variant }: IndicatorsProps) {
  if (variant === "numbers") {
    return (
      <View style={styles.indicatorRow}>
        <View style={styles.numbersChip}>
          <Text style={styles.numbersText}>
            {activeIndex + 1} / {count}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.indicatorRow}>
      {Array.from({ length: count }).map((_, i) => {
        const isActive = i === activeIndex;
        if (variant === "bars") {
          return (
            <View
              key={i}
              style={[styles.bar, isActive && styles.barActive]}
            />
          );
        }
        return (
          <View
            key={i}
            style={[styles.dot, isActive && styles.dotActive]}
          />
        );
      })}
    </View>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Main component
   ────────────────────────────────────────────────────────────────── */

/** Swipeable image/content carousel with indicators, auto-play, and infinite-scroll */
export const Carousel = ({
  items,
  activeIndex,
  onChange,
  autoPlay = false,
  autoPlayInterval = 3000,
  infinite = false,
  showIndicators = true,
  indicatorVariant = "dots",
  variant = "default",
  height = 220,
  style,
}: CarouselProps) => {
  const [internalIndex, setInternalIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const currentIndexRef = useRef(0);

  const currentIndex = activeIndex !== undefined ? activeIndex : internalIndex;
  currentIndexRef.current = currentIndex;

  /* For infinite scroll: surround items with clones of first and last */
  const useInfinite = infinite && items.length > 1;
  const displayItems = useInfinite
    ? [items[items.length - 1], ...items, items[0]]
    : items;
  const indexOffset = useInfinite ? 1 : 0;

  /* ── goToIndex ── */
  const goToIndex = useCallback(
    (rawIndex: number) => {
      const next = useInfinite
        ? ((rawIndex % items.length) + items.length) % items.length
        : Math.max(0, Math.min(rawIndex, items.length - 1));

      if (activeIndex === undefined) {
        setInternalIndex(next);
      }
      onChange?.(next);
    },
    [activeIndex, items.length, onChange, useInfinite],
  );

  /* ── Scroll to the active slide whenever it changes or width is measured ── */
  useEffect(() => {
    if (containerWidth === 0) return;
    scrollRef.current?.scrollTo({
      x: (currentIndex + indexOffset) * containerWidth,
      animated: false,
    });
  }, [currentIndex, containerWidth, indexOffset]);

  /* ── Auto-play ── */
  useEffect(() => {
    if (!autoPlay || items.length <= 1) return;
    const id = setInterval(() => {
      goToIndex((currentIndexRef.current + 1) % items.length);
    }, autoPlayInterval);
    return () => clearInterval(id);
  }, [autoPlay, autoPlayInterval, goToIndex, items.length]);

  /* ── Handle swipe completion ── */
  const handleMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (containerWidth === 0) return;
      const rawIndex = Math.round(
        e.nativeEvent.contentOffset.x / containerWidth,
      );

      if (useInfinite) {
        if (rawIndex === 0) {
          /* Swiped before first real slide → teleport to real last */
          scrollRef.current?.scrollTo({
            x: items.length * containerWidth,
            animated: false,
          });
          goToIndex(items.length - 1);
          return;
        }
        if (rawIndex === displayItems.length - 1) {
          /* Swiped after last real slide → teleport to real first */
          scrollRef.current?.scrollTo({
            x: containerWidth,
            animated: false,
          });
          goToIndex(0);
          return;
        }
        goToIndex(rawIndex - indexOffset);
      } else {
        goToIndex(rawIndex);
      }
    },
    [
      containerWidth,
      displayItems.length,
      goToIndex,
      indexOffset,
      items.length,
      useInfinite,
    ],
  );

  /* ── Empty state ── */
  if (items.length === 0) {
    return (
      <View style={[styles.container, { height }, style]}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No slides</Text>
        </View>
      </View>
    );
  }

  /* ── Slide inner style based on variant ── */
  const slideInnerStyle = [
    styles.slideInner,
    variant === "card" && styles.cardInner,
    variant === "compact" && styles.compactInner,
  ];

  return (
    <View
      style={[styles.container, style]}
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
    >
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        scrollEventThrottle={16}
        decelerationRate="fast"
        style={{ height }}
      >
        {displayItems.map((item, index) => (
          <View
            key={`${item.id}-${index}`}
            style={[styles.slide, { width: containerWidth, height }]}
          >
            <View style={slideInnerStyle}>{item.content}</View>
          </View>
        ))}
      </ScrollView>

      {showIndicators && items.length > 1 && (
        <Indicators
          count={items.length}
          activeIndex={currentIndex}
          variant={indicatorVariant}
        />
      )}
    </View>
  );
};

/* ──────────────────────────────────────────────────────────────────
   Styles
   ────────────────────────────────────────────────────────────────── */

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    backgroundColor: "transparent",
  },

  /* Slide */
  slide: {
    overflow: "hidden",
  },
  slideInner: {
    flex: 1,
  },
  cardInner: {
    flex: 1,
    margin: 12,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  compactInner: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 8,
    overflow: "hidden",
  },

  /* Indicators row */
  indicatorRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    gap: 6,
  },

  /* Dot indicators */
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D1D1D6",
  },
  dotActive: {
    width: 20,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#007AFF",
  },

  /* Bar indicators */
  bar: {
    width: 16,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#D1D1D6",
  },
  barActive: {
    width: 32,
    backgroundColor: "#007AFF",
  },

  /* Number indicator */
  numbersChip: {
    backgroundColor: "rgba(0,0,0,0.45)",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  numbersText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  /* Empty state */
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#8E8E93",
  },
});
