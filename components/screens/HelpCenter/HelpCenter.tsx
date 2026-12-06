import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Accordion } from "../../Accordion/Accordion";
import { Alert } from "../../Alert/Alert";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { Footer } from "../../Footer/Footer";
import { Pill } from "../../Pill/Pill";
import { Spinner } from "../../Spinner/Spinner";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info";

export interface HelpCategory {
  value: string;
  label: string;
  icon?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ArticleCard {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  badge?: string;
  badgeVariant?: BadgeVariant;
}

export interface HelpCenterProps {
  searchQuery?: string;
  categories?: HelpCategory[];
  activeCategory?: string;
  faqs?: FaqItem[];
  articles?: ArticleCard[];
  isLoading?: boolean;
  contactEmail?: string;
  contactPhone?: string;
  onSearch?: (query: string) => void;
  onCategoryChange?: (cat: string) => void;
  onSelectArticle?: (id: string) => void;
  onContactSupport?: () => void;
  onClearSearch?: () => void;
}

const DEFAULT_CATEGORIES: HelpCategory[] = [
  { value: "all", label: "All", icon: "🏠" },
  { value: "getting_started", label: "Getting Started", icon: "🚀" },
  { value: "account", label: "Account", icon: "👤" },
  { value: "billing", label: "Billing", icon: "💳" },
  { value: "orders", label: "Orders", icon: "📦" },
];

const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "1",
    question: "How do I reset my password?",
    answer: "Go to the Login screen and tap 'Forgot Password'. Enter your email address and we'll send you a reset link. The link expires after 24 hours.",
  },
  {
    id: "2",
    question: "How long does delivery take?",
    answer: "Standard delivery takes 3–5 business days. Express delivery takes 1–2 business days. You'll receive tracking information once your order ships.",
  },
  {
    id: "3",
    question: "What is your return policy?",
    answer: "We offer free returns within 30 days of purchase. Items must be in their original condition with tags attached. Visit the Returns section in your order history to start a return.",
  },
  {
    id: "4",
    question: "Can I change or cancel my order?",
    answer: "Orders can be modified or cancelled within 1 hour of placement. After that, the order enters processing and changes may not be possible. Contact support immediately if you need to make changes.",
  },
  {
    id: "5",
    question: "How do I update my payment method?",
    answer: "Go to Settings > Payment Methods to add, remove, or update your saved payment methods. Changes apply to future orders only.",
  },
];

const DEFAULT_ARTICLES: ArticleCard[] = [
  {
    id: "1",
    title: "Getting Started with Your Account",
    excerpt: "Learn how to set up your profile, add a payment method, and place your first order.",
    category: "Getting Started",
    readTime: "3 min read",
    badge: "Popular",
    badgeVariant: "success",
  },
  {
    id: "2",
    title: "Understanding Your Order Status",
    excerpt: "A complete guide to the different order statuses and what each one means.",
    category: "Orders",
    readTime: "2 min read",
  },
  {
    id: "3",
    title: "How to Use Promo Codes",
    excerpt: "Step-by-step instructions for applying discount codes at checkout.",
    category: "Billing",
    readTime: "1 min read",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "4",
    title: "Securing Your Account",
    excerpt: "Best practices for keeping your account safe, including 2FA setup.",
    category: "Account",
    readTime: "4 min read",
    badge: "Updated",
    badgeVariant: "info",
  },
];

export const HelpCenter = ({
  searchQuery = "",
  categories,
  activeCategory = "all",
  faqs,
  articles,
  isLoading = false,
  contactEmail,
  contactPhone,
  onSearch,
  onCategoryChange,
  onSelectArticle,
  onContactSupport,
  onClearSearch,
}: HelpCenterProps) => {
  const catList = categories ?? DEFAULT_CATEGORIES;
  const faqList = faqs ?? DEFAULT_FAQS;
  const articleList = articles ?? DEFAULT_ARTICLES;

  return (
    <ScrollView style={styles.scroll}>
      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.title}>Help Center</Text>
        <Text style={styles.subtitle}>How can we help you?</Text>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={(v) => (onSearch ?? (() => {}))(v)}
            placeholder="Search help articles…"
            placeholderTextColor="#8E8E93"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 ? (
            <Button label="×" onPress={onClearSearch ?? (() => {})} />
          ) : null}
        </View>
      </View>

      {/* Categories */}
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
              label={cat.icon ? `${cat.icon} ${cat.label}` : cat.label}
              variant={activeCategory === cat.value ? "primary" : "default"}
              onPress={() => (onCategoryChange ?? (() => {}))(cat.value)}
            />
          ))}
        </ScrollView>
      ) : null}

      <Divider />

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading help content…</Text>
        </View>
      ) : (
        <>
          {/* FAQ Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
            {faqList.length === 0 ? (
              <Text style={styles.emptyText}>No FAQs available right now.</Text>
            ) : (
              <Accordion
                variant="bordered"
                items={faqList.map((faq) => ({
                  title: faq.question,
                  content: <Text style={styles.faqAnswer}>{faq.answer}</Text>,
                }))}
              />
            )}
          </View>

          <Divider style={styles.sectionDivider} />

          {/* Articles Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Articles &amp; Guides</Text>
            {articleList.length === 0 ? (
              <Text style={styles.emptyText}>No articles available right now.</Text>
            ) : (
              articleList.map((article, index) => (
                <View key={article.id} style={index > 0 ? styles.articleSpacing : undefined}>
                  <View style={styles.cardOutlined}>
                    <View style={styles.articleTopRow}>
                      <Text style={styles.articleTitle}>{article.title}</Text>
                      {article.badge ? (
                        <Badge
                          label={article.badge}
                          variant={article.badgeVariant ?? "secondary"}
                          size="small"
                        />
                      ) : null}
                    </View>
                    <Text style={styles.articleExcerpt} numberOfLines={2}>
                      {article.excerpt}
                    </Text>
                    <View style={styles.articleFooter}>
                      <Text style={styles.articleMeta}>
                        {article.category} · {article.readTime}
                      </Text>
                      <Button
                        label="Read More"
                        onPress={() => (onSelectArticle ?? (() => {}))(article.id)}
                      />
                    </View>
                  </View>
                </View>
              ))
            )}
          </View>

          <Divider style={styles.sectionDivider} />

          {/* Contact Support */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Still need help?</Text>
            <Alert
              variant="info"
              message="Our support team is available Mon–Fri, 9am–6pm."
            />
            {contactEmail ? (
              <Text style={styles.contactLine}>📧 {contactEmail}</Text>
            ) : null}
            {contactPhone ? (
              <Text style={styles.contactLine}>📞 {contactPhone}</Text>
            ) : null}
            <Button
              primary
              label="Contact Support"
              onPress={onContactSupport ?? (() => {})}
              style={styles.fullWidth}
            />
          </View>
        </>
      )}

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="We're here to help" align="center" />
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
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#000000",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: "#8E8E93",
    marginBottom: 12,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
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
  loadingArea: {
    paddingVertical: 40,
    alignItems: "center",
    gap: 8,
  },
  loadingText: {
    color: "#8E8E93",
    fontSize: 14,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 12,
  },
  sectionDivider: {
    marginTop: 20,
  },
  emptyText: {
    color: "#8E8E93",
    fontSize: 14,
    textAlign: "center",
    paddingVertical: 16,
  },
  faqAnswer: {
    fontSize: 14,
    color: "#333333",
    lineHeight: 20,
  },
  articleSpacing: {
    marginTop: 10,
  },
  cardOutlined: {
    borderWidth: 1,
    borderColor: "#D1D1D6",
    borderRadius: 8,
    padding: 16,
  },
  articleTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 6,
  },
  articleTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000000",
    flex: 1,
  },
  articleExcerpt: {
    fontSize: 13,
    color: "#8E8E93",
    lineHeight: 18,
    marginBottom: 8,
  },
  articleFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  articleMeta: {
    fontSize: 12,
    color: "#8E8E93",
  },
  contactLine: {
    fontSize: 14,
    color: "#333333",
    marginTop: 8,
    marginBottom: 4,
  },
  fullWidth: {
    width: "100%",
    marginTop: 12,
  },
  footerDivider: {
    marginTop: 16,
  },
});
