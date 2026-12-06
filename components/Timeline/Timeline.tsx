import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export type TimelineStatus =
  | "completed"
  | "current"
  | "pending"
  | "error"
  | "warning";

export interface TimelineItemType {
  /** Unique identifier */
  id: string;
  /** Primary event label */
  title: string;
  /** Supporting detail text */
  description?: string;
  /** Date/time string displayed above the title */
  timestamp?: string;
  /** Visual status driving dot colour and appearance */
  status?: TimelineStatus;
  /** Override the dot background colour */
  dotColor?: string;
  /** Single character or emoji rendered inside the dot */
  icon?: string;
  /** Extra JSX rendered below the description */
  content?: ReactNode;
}

export interface TimelineProps {
  /** Ordered list of events to display */
  items: TimelineItemType[];
  /** "vertical" (default) stacks items top-to-bottom; "horizontal" scrolls left-to-right */
  orientation?: "vertical" | "horizontal";
  /** Wrapper card visual style */
  variant?: "default" | "outlined" | "filled";
  /** Appearance of the connector line between dots */
  lineStyle?: "solid" | "dashed";
  /** Size of the dot marker */
  dotSize?: "small" | "medium" | "large";
  /** Render the connector line between dots */
  showConnector?: boolean;
  /** Alternate content to the left / right of the centre connector (vertical only) */
  alternating?: boolean;
  /** Extra style for the outermost container */
  style?: StyleProp<ViewStyle>;
}

/* ──────────────────────────────────────────────────────────────────
   Constants
   ────────────────────────────────────────────────────────────────── */

const STATUS_COLORS: Record<TimelineStatus, string> = {
  completed: "#34C759",
  current: "#007AFF",
  pending: "#C7C7CC",
  error: "#FF3B30",
  warning: "#FF9500",
};

const DOT_DIM = { small: 10, medium: 16, large: 24 } as const;
const ICON_FONT_SIZE = { small: 5, medium: 7, large: 11 } as const;
const CONNECTOR_COLOR = "#D1D1D6";

function resolveDotColor(item: TimelineItemType): string {
  if (item.dotColor) return item.dotColor;
  if (item.status) return STATUS_COLORS[item.status];
  return "#007AFF";
}

/* ──────────────────────────────────────────────────────────────────
   Sub-components
   ────────────────────────────────────────────────────────────────── */

function TimelineDot({
  item,
  dotSize,
}: {
  item: TimelineItemType;
  dotSize: NonNullable<TimelineProps["dotSize"]>;
}) {
  const size = DOT_DIM[dotSize];
  const color = resolveDotColor(item);
  const isPending = item.status === "pending";

  return (
    <View
      style={[
        styles.dot,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: isPending ? "#FFFFFF" : color,
          borderWidth: isPending ? 2 : 0,
          borderColor: isPending ? color : "transparent",
        },
      ]}
    >
      {item.icon ? (
        <Text
          style={{
            fontSize: ICON_FONT_SIZE[dotSize],
            color: isPending ? color : "#FFFFFF",
            lineHeight: ICON_FONT_SIZE[dotSize] + 2,
          }}
        >
          {item.icon}
        </Text>
      ) : null}
    </View>
  );
}

function ContentBlock({
  item,
  textAlign = "left",
}: {
  item: TimelineItemType;
  textAlign?: "left" | "right";
}) {
  return (
    <View>
      {item.timestamp ? (
        <Text style={[styles.timestamp, { textAlign }]}>{item.timestamp}</Text>
      ) : null}
      <Text style={[styles.itemTitle, { textAlign }]}>{item.title}</Text>
      {item.description ? (
        <Text style={[styles.itemDescription, { textAlign }]}>
          {item.description}
        </Text>
      ) : null}
      {item.content ? (
        <View style={styles.customContent}>{item.content}</View>
      ) : null}
    </View>
  );
}

function VertConnector({
  lineStyle,
}: {
  lineStyle: NonNullable<TimelineProps["lineStyle"]>;
}) {
  return (
    <View
      style={[
        styles.vertConnector,
        lineStyle === "dashed"
          ? styles.dashedVertConnector
          : styles.solidVertConnector,
      ]}
    />
  );
}

function HorizConnector({
  lineStyle,
  visible,
}: {
  lineStyle: NonNullable<TimelineProps["lineStyle"]>;
  visible: boolean;
}) {
  if (!visible) {
    return <View style={styles.horizConnectorPlaceholder} />;
  }
  return (
    <View
      style={[
        styles.horizConnector,
        lineStyle === "dashed"
          ? styles.dashedHorizConnector
          : styles.solidHorizConnector,
      ]}
    />
  );
}

/* ──────────────────────────────────────────────────────────────────
   Main component
   ────────────────────────────────────────────────────────────────── */

/** Vertical or horizontal timeline for chronological events, order history, and activity feeds */
export const Timeline = ({
  items,
  orientation = "vertical",
  variant = "default",
  lineStyle = "solid",
  dotSize = "medium",
  showConnector = true,
  alternating = false,
  style,
}: TimelineProps) => {
  const containerStyle = [
    variant === "outlined" && styles.variantOutlined,
    variant === "filled" && styles.variantFilled,
    style,
  ];

  const dotColWidth = DOT_DIM[dotSize] + 20;

  /* ── Horizontal ── */
  if (orientation === "horizontal") {
    return (
      <View style={containerStyle}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.horizRow}>
            {items.map((item, index) => (
              <View key={item.id} style={styles.horizItem}>
                <View style={styles.horizDotRow}>
                  <HorizConnector
                    lineStyle={lineStyle}
                    visible={showConnector && index > 0}
                  />
                  <TimelineDot item={item} dotSize={dotSize} />
                  <HorizConnector
                    lineStyle={lineStyle}
                    visible={showConnector && index < items.length - 1}
                  />
                </View>
                <View style={styles.horizContent}>
                  <ContentBlock item={item} />
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  }

  /* ── Vertical ── */
  return (
    <View style={containerStyle}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const isOdd = index % 2 !== 0;

        /* Alternating layout */
        if (alternating) {
          return (
            <View key={item.id} style={styles.vertRow}>
              <View style={styles.altLeft}>
                {isOdd ? (
                  <View style={styles.altLeftPad}>
                    <ContentBlock item={item} textAlign="right" />
                  </View>
                ) : null}
              </View>
              <View style={[styles.dotCol, { width: dotColWidth }]}>
                <TimelineDot item={item} dotSize={dotSize} />
                {showConnector && !isLast ? (
                  <VertConnector lineStyle={lineStyle} />
                ) : null}
              </View>
              <View style={styles.altRight}>
                {!isOdd ? (
                  <View style={styles.altRightPad}>
                    <ContentBlock item={item} />
                  </View>
                ) : null}
              </View>
            </View>
          );
        }

        /* Standard layout */
        return (
          <View key={item.id} style={styles.vertRow}>
            <View style={[styles.dotCol, { width: dotColWidth }]}>
              <TimelineDot item={item} dotSize={dotSize} />
              {showConnector && !isLast ? (
                <VertConnector lineStyle={lineStyle} />
              ) : null}
            </View>
            <View style={styles.contentCol}>
              <ContentBlock item={item} />
            </View>
          </View>
        );
      })}
    </View>
  );
};

/* ──────────────────────────────────────────────────────────────────
   Styles
   ────────────────────────────────────────────────────────────────── */

const styles = StyleSheet.create({
  variantOutlined: {
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderRadius: 12,
    padding: 16,
  },
  variantFilled: {
    backgroundColor: "#F2F2F7",
    borderRadius: 12,
    padding: 16,
  },

  /* Vertical layout */
  vertRow: {
    flexDirection: "row",
  },
  dotCol: {
    alignItems: "center",
  },
  contentCol: {
    flex: 1,
    paddingLeft: 8,
    paddingBottom: 20,
  },

  /* Alternating */
  altLeft: {
    flex: 1,
  },
  altRight: {
    flex: 1,
  },
  altLeftPad: {
    paddingRight: 8,
    paddingBottom: 20,
  },
  altRightPad: {
    paddingLeft: 8,
    paddingBottom: 20,
  },

  /* Vertical connector */
  vertConnector: {
    flex: 1,
    minHeight: 16,
  },
  solidVertConnector: {
    width: 2,
    backgroundColor: CONNECTOR_COLOR,
  },
  dashedVertConnector: {
    width: 0,
    borderLeftWidth: 2,
    borderLeftColor: CONNECTOR_COLOR,
    borderStyle: "dashed",
  },

  /* Horizontal layout */
  horizRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  horizItem: {
    width: 110,
    alignItems: "center",
  },
  horizDotRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  horizConnectorPlaceholder: {
    flex: 1,
  },
  horizConnector: {
    flex: 1,
  },
  solidHorizConnector: {
    height: 2,
    backgroundColor: CONNECTOR_COLOR,
  },
  dashedHorizConnector: {
    height: 0,
    borderTopWidth: 2,
    borderTopColor: CONNECTOR_COLOR,
    borderStyle: "dashed",
  },
  horizContent: {
    marginTop: 8,
    paddingHorizontal: 4,
    width: "100%",
  },

  /* Dot */
  dot: {
    alignItems: "center",
    justifyContent: "center",
  },

  /* Content */
  timestamp: {
    fontSize: 11,
    color: "#8E8E93",
    marginBottom: 2,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
  },
  itemDescription: {
    fontSize: 12,
    color: "#3C3C43",
    marginTop: 2,
    lineHeight: 17,
  },
  customContent: {
    marginTop: 8,
  },
});
