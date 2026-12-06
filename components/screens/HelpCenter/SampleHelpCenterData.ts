import type { ArticleCard } from "./HelpCenter";

export const sampleFaqsData = [
  {
    id: "0",
    question: "Frequently asked question number 1?",
    answer:
      "This is the detailed answer to question 1. It provides comprehensive information to help users resolve this issue quickly and effectively.",
  },
  {
    id: "1",
    question: "Frequently asked question number 2?",
    answer:
      "This is the detailed answer to question 2. It provides comprehensive information to help users resolve this issue quickly and effectively.",
  },
  {
    id: "2",
    question: "Frequently asked question number 3?",
    answer:
      "This is the detailed answer to question 3. It provides comprehensive information to help users resolve this issue quickly and effectively.",
  },
  {
    id: "3",
    question: "Frequently asked question number 4?",
    answer:
      "This is the detailed answer to question 4. It provides comprehensive information to help users resolve this issue quickly and effectively.",
  },
  {
    id: "4",
    question: "Frequently asked question number 5?",
    answer:
      "This is the detailed answer to question 5. It provides comprehensive information to help users resolve this issue quickly and effectively.",
  },
  {
    id: "5",
    question: "Frequently asked question number 6?",
    answer:
      "This is the detailed answer to question 6. It provides comprehensive information to help users resolve this issue quickly and effectively.",
  },
  {
    id: "6",
    question: "Frequently asked question number 7?",
    answer:
      "This is the detailed answer to question 7. It provides comprehensive information to help users resolve this issue quickly and effectively.",
  },
  {
    id: "7",
    question: "Frequently asked question number 8?",
    answer:
      "This is the detailed answer to question 8. It provides comprehensive information to help users resolve this issue quickly and effectively.",
  },
  {
    id: "8",
    question: "Frequently asked question number 9?",
    answer:
      "This is the detailed answer to question 9. It provides comprehensive information to help users resolve this issue quickly and effectively.",
  },
  {
    id: "9",
    question: "Frequently asked question number 10?",
    answer:
      "This is the detailed answer to question 10. It provides comprehensive information to help users resolve this issue quickly and effectively.",
  },
  {
    id: "11",
    question:
      "I placed an order last week and haven't received a shipping confirmation email yet, and when I check my order history the status still shows 'Processing' — what should I do and how long should I expect to wait before the status changes?",
    answer:
      "Please allow up to 2 business days for processing. If your order remains in 'Processing' status after this time, please contact our support team with your order number.",
  },

  {
    id: "12",
    question: "How do I return an item?",
    answer:
      "To return an item, please follow these steps: First, navigate to your Order History from the main menu. Locate the order containing the item you wish to return and tap on it. Select 'Return Item' and choose the reason for your return from the provided options. You can choose between a full refund to your original payment method, a store credit, or an exchange for a different size or colour. Once submitted, you will receive a prepaid return shipping label via email within 24 hours. Pack the item securely in its original packaging if possible, attach the label, and drop it off at any authorised courier location. Refunds are typically processed within 5–10 business days of us receiving the returned item.",
  },
];

export const ShortFaqsData = [
  {
    id: "1",
    question: "Can I cancel my order?",
    answer: "Yes, within 1 hour of placing it.",
  },
  {
    id: "2",
    question: "Is my data secure?",
    answer: "Yes, we use industry-standard encryption.",
  },
];

export const SampleCategories = [
  { value: "all", label: "All", icon: "🏠" },
  { value: "a", label: "Getting Started", icon: "🚀" },
  { value: "b", label: "Account", icon: "👤" },
  { value: "c", label: "Billing", icon: "💳" },
  { value: "d", label: "Orders", icon: "📦" },
  { value: "e", label: "Shipping", icon: "🚚" },
  { value: "f", label: "Returns", icon: "↩️" },
  { value: "g", label: "Technical", icon: "⚙️" },
];

export const sampleArticlesData = [
  {
    id: "0",
    title: "Help Article 1: Comprehensive Guide",
    excerpt:
      "A detailed explanation of topic 1 covering all the key points users need to know.",
    category: "Getting Started",
    readTime: "1 min read",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "1",
    title: "Help Article 2: Comprehensive Guide",
    excerpt:
      "A detailed explanation of topic 2 covering all the key points users need to know.",
    category: "Account",
    readTime: "2 min read",
    badge: "Updated",
    badgeVariant: "primary",
  },
  {
    id: "2",
    title: "Help Article 3: Comprehensive Guide",
    excerpt:
      "A detailed explanation of topic 3 covering all the key points users need to know.",
    category: "Billing",
    readTime: "3 min read",
    badge: "Popular",
    badgeVariant: "primary",
  },
  {
    id: "3",
    title: "Help Article 4: Comprehensive Guide",
    excerpt:
      "A detailed explanation of topic 4 covering all the key points users need to know.",
    category: "Orders",
    readTime: "4 min read",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "4",
    title: "Help Article 5: Comprehensive Guide",
    excerpt:
      "A detailed explanation of topic 5 covering all the key points users need to know.",
    category: "Getting Started",
    readTime: "5 min read",
    badge: "Updated",
    badgeVariant: "primary",
  },
  {
    id: "5",
    title: "Help Article 6: Comprehensive Guide",
    excerpt:
      "A detailed explanation of topic 6 covering all the key points users need to know.",
    category: "Account",
    readTime: "6 min read",
    badge: "Popular",
    badgeVariant: "primary",
  },
  {
    id: "6",
    title: "Help Article 7: Comprehensive Guide",
    excerpt:
      "A detailed explanation of topic 7 covering all the key points users need to know.",
    category: "Billing",
    readTime: "7 min read",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "7",
    title: "Help Article 8: Comprehensive Guide",
    excerpt:
      "A detailed explanation of topic 8 covering all the key points users need to know.",
    category: "Orders",
    readTime: "8 min read",
    badge: "Updated",
    badgeVariant: "primary",
  },
  {
    id: "8",
    title:
      "A Complete and Comprehensive Guide to Managing Your Account Settings, Payment Methods, and Personal Information in the Application",
    excerpt: "Step-by-step walkthrough of all account management features.",
    category: "Account",
    readTime: "8 min read",
    badge: "Detailed",
    badgeVariant: "info",
  },
  {
    id: "9",
    title: "Understanding Billing",
    excerpt: "How billing works.",
    category: "Billing",
    readTime: "2 min read",
  },
  {
    id: "10",
    title: "Shipping Information",
    excerpt: "Delivery times and costs.",
    category: "Orders",
    readTime: "1 min read",
  },
] satisfies ArticleCard[];

/** Article with an extra-long title — stable fixture for long-title layout stories. */
export const articleWithLongTitle = sampleArticlesData.find((a) => a.id === "8")!;

/** Two articles without badges — Help Center “no badge” layout stories. */
export const articlesWithoutBadgesStory: ArticleCard[] = [
  sampleArticlesData.find((a) => a.id === "9")!,
  sampleArticlesData.find((a) => a.id === "10")!,
];
