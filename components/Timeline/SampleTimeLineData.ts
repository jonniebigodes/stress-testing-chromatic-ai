import type { TimelineItemType } from "./Timeline";
export const SampleTimelineItems: TimelineItemType[] = [
  { id: "1", title: "Step one", status: "completed" },
  { id: "2", title: "Step two", status: "current" },
  { id: "3", title: "Step three", status: "pending" },
  {
    id: "4",
    title: "Order placed",
    timestamp: "Mar 10, 9:00 AM",
    status: "completed",
    description: "3 items · $84.99",
  },
  {
    id: "5",
    title: "Payment confirmed",
    timestamp: "Mar 10, 9:05 AM",
    status: "completed",
  },
  {
    id: "6",
    title: "Preparing your order",
    timestamp: "Mar 10, 10:30 AM",
    status: "current",
  },
  {
    id: "7",
    title: "Shipped",
    status: "pending",
  },
  {
    id: "8",
    title: "Delivered",
    status: "pending",
  },
  {
    id: "9",
    title: "Delivered",
    status: "pending",
    description: "FedEx · TRK98765432",
  },
  {
    id: "10",
    title: "In transit",
    status: "current",
    description: "Expected Mar 11",
  },
  { id: "11", title: "Invoice created", status: "completed" },
  {
    id: "12",
    title: "Payment due",
    status: "warning",
    description: "Due in 3 days",
  },
  { id: "13", title: "Account suspended", status: "pending" },
  {
    id: "14",
    title: "Ordered",
    icon: "🛒",
    status: "completed",
    timestamp: "Day 1",
  },
  {
    id: "15",
    title: "Packed",
    icon: "📦",
    status: "completed",
    timestamp: "Day 2",
  },
  {
    id: "16",
    title: "Shipped",
    icon: "🚚",
    status: "current",
    timestamp: "Day 3",
  },
  { id: "17", title: "Arriving", icon: "✈️", status: "pending" },
  { id: "18", title: "Delivered", icon: "🏠", status: "pending" },
  {
    id: "19",
    title:
      "This is a very long event title that demonstrates text wrapping behaviour",
    status: "completed",
    timestamp: "9:00 AM",
  },
  {
    id: "20",
    title:
      "Another extremely long title to show how the layout handles multi-line text",
    status: "current",
    timestamp: "10:00 AM",
  },
  {
    id: "21",
    title: "Short title",
    status: "pending",
  },
  {
    id: "22",
    title: "System update",
    description:
      "Applied critical security patches to all production servers. No downtime was experienced during the maintenance window.",
    status: "completed",
    timestamp: "2:00 AM",
  },
  {
    id: "23",
    title: "Database migration",
    description:
      "Migrated 4.2 million user records to the new schema. The process completed in 47 minutes with zero data loss.",
    status: "completed",
    timestamp: "3:15 AM",
  },
  {
    id: "24",
    title: "Monitoring resumed",
    description: "All health checks passing.",
    status: "current",
    timestamp: "4:00 AM",
  },
];

export const sampleTimelineItemsOne = SampleTimelineItems.slice(0, 1);
export const sampleTimelineItemsTwo = SampleTimelineItems.slice(0, 2);
export const sampleTimelineItemsThree = SampleTimelineItems.slice(0, 3);
export const sampleTimelineItemsSix = SampleTimelineItems.slice(0, 6);

export const SampleCompletedTimelineItems: TimelineItemType[] = [
  { id: "1", title: "Registered", status: "completed", timestamp: "Jan 1" },
  {
    id: "2",
    title: "Verified email",
    status: "completed",
    timestamp: "Jan 2",
  },
  {
    id: "3",
    title: "Profile complete",
    status: "completed",
    timestamp: "Jan 3",
  },
  {
    id: "4",
    title: "First purchase",
    status: "completed",
    timestamp: "Jan 5",
  },
];

export const SampleCurrentTimelineItems: TimelineItemType[] = [
  { id: "1", title: "Registered", status: "current", timestamp: "Jan 1" },
  {
    id: "2",
    title: "Verified email",
    status: "current",
    timestamp: "Jan 2",
  },
  {
    id: "3",
    title: "Profile complete",
    status: "current",
    timestamp: "Jan 3",
  },
];

export const SampleDevelopmentTimelineItems: TimelineItemType[] = [
  {
    id: "1",
    title: "Design approved",
    status: "completed",
    timestamp: "Week 1",
  },
  {
    id: "2",
    title: "Development",
    status: "completed",
    timestamp: "Week 2",
  },
  { id: "3", title: "Code review", status: "error", timestamp: "Week 3" },
  { id: "4", title: "Testing", status: "warning", timestamp: "Week 4" },
  { id: "5", title: "Deployment", status: "current", timestamp: "Week 5" },
  { id: "6", title: "Launch", status: "pending" },
  { id: "7", title: "Build started", status: "completed" },
  { id: "8", title: "Unit tests", status: "completed" },
  {
    id: "9",
    title: "Integration tests",
    status: "error",
    description: "3 tests failed",
  },
  { id: "10", title: "Deploy", status: "pending" },
];

export const SampleOrderHistoryTimelineItems: TimelineItemType[] = [
  {
    id: "1",
    title: "Order #A-1042 placed",
    timestamp: "Mar 8 · 11:23 AM",
    status: "completed",
    description: "3 items · $84.99",
  },
  {
    id: "2",
    title: "Payment processed",
    timestamp: "Mar 8 · 11:23 AM",
    status: "completed",
    description: "Visa ···4321",
  },
  {
    id: "3",
    title: "Warehouse confirmed",
    timestamp: "Mar 9 · 8:00 AM",
    status: "completed",
  },
  {
    id: "4",
    title: "Packed and labelled",
    timestamp: "Mar 9 · 2:30 PM",
    status: "completed",
  },
  {
    id: "5",
    title: "Handed to courier",
    timestamp: "Mar 9 · 4:00 PM",
    status: "completed",
    description: "FedEx · TRK98765432",
  },
  {
    id: "6",
    title: "In transit",
    timestamp: "Mar 10 · 7:00 AM",
    status: "current",
    description: "Expected Mar 11",
  },
  { id: "7", title: "Out for delivery", status: "pending" },
  { id: "8", title: "Delivered", status: "pending" },

  {
    id: "9",
    icon: "📋",
    title: "Order confirmed",
    timestamp: "Mon 8:00 AM",
    status: "completed",
  },
  {
    id: "10",
    icon: "📦",
    title: "Packed",
    timestamp: "Mon 2:00 PM",
    status: "completed",
  },
  {
    id: "11",
    icon: "🚛",
    title: "Left warehouse",
    timestamp: "Tue 6:00 AM",
    status: "completed",
  },
  {
    id: "12",
    icon: "🏙️",
    title: "Arrived in your city",
    timestamp: "Tue 3:00 PM",
    status: "current",
    description: "Chicago distribution centre",
  },
  { id: "13", icon: "🛵", title: "Out for delivery", status: "pending" },
  { id: "14", icon: "🏠", title: "Delivered", status: "pending" },
];

export const SampleActivityFeedTimelineItems: TimelineItemType[] = [
  {
    id: "1",
    title: "Sarah liked your photo",
    timestamp: "Just now",
    description: "Mountain sunrise hike",
    dotColor: "#FF2D55",
    icon: "♥",
  },
  {
    id: "2",
    title: "New follower",
    timestamp: "5 min ago",
    description: "@mikejohnson started following you",
    dotColor: "#007AFF",
    icon: "+",
  },
  {
    id: "3",
    title: "Comment on your post",
    timestamp: "12 min ago",
    description: '"Absolutely stunning shot!"',
    dotColor: "#FF9500",
    icon: "💬",
  },
  {
    id: "4",
    title: "You were mentioned",
    timestamp: "1 hr ago",
    description: "@alice tagged you in a story",
    dotColor: "#AF52DE",
    icon: "@",
  },
  {
    id: "5",
    title: "Post reached 500 likes",
    timestamp: "2 hrs ago",
    dotColor: "#34C759",
    icon: "★",
  },
];

export const SampleChangeLogTimelineItems: TimelineItemType[] = [
  {
    id: "1",
    title: "v2.3.0",
    timestamp: "Apr 2024",
    status: "completed",
    description:
      "Added Timeline component, improved Accordion animation, fixed Badge overflow",
  },
  {
    id: "2",
    title: "v2.2.1",
    timestamp: "Mar 2024",
    status: "completed",
    description: "Hotfix for Calendar rendering on Android 13",
  },
  {
    id: "3",
    title: "v2.2.0",
    timestamp: "Mar 2024",
    status: "completed",
    description: "New Datepicker, RatingGroup, and PinInput components",
  },
  {
    id: "4",
    title: "v2.1.0",
    timestamp: "Feb 2024",
    status: "completed",
    description: "Dark mode support across all components",
  },
  {
    id: "5",
    title: "v2.4.0",
    timestamp: "Coming soon",
    status: "pending",
    description: "Notification centre, Chat bubble component",
  },
];

export const SampleTaskTimelineItems: TimelineItemType[] = [
  {
    id: "1",
    icon: "✓",
    title: "Create account",
    description: "Enter email and password",
    status: "completed",
  },
  {
    id: "2",
    icon: "✓",
    title: "Verify email",
    description: "Check inbox for confirmation link",
    status: "completed",
  },
  {
    id: "3",
    icon: "3",
    title: "Complete profile",
    description: "Add your name and photo",
    status: "current",
  },
  {
    id: "4",
    icon: "4",
    title: "Connect wallet",
    description: "Link your payment method",
    status: "pending",
  },
  {
    id: "5",
    icon: "5",
    title: "Start exploring",
    description: "You are all set!",
    status: "pending",
  },
];

export const SampleDotColorProjectTimelineItems: TimelineItemType[] = [
  {
    id: "1",
    title: "Critical",
    dotColor: "#FF3B30",
    description: "Severity: P0",
  },
  {
    id: "2",
    title: "High",
    dotColor: "#FF9500",
    description: "Severity: P1",
  },
  {
    id: "3",
    title: "Medium",
    dotColor: "#FFCC00",
    description: "Severity: P2",
  },
  {
    id: "4",
    title: "Low",
    dotColor: "#34C759",
    description: "Severity: P3",
  },
  {
    id: "5",
    title: "Info",
    dotColor: "#007AFF",
    description: "Severity: P4",
  },
];
