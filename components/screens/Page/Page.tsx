import { Linking, ScrollView, StyleSheet, Text, View } from "react-native";
import { Header } from "../../Header/Header";

export interface PageProps {
  user?: { name: string };
  onLogin?: () => void;
  onLogout?: () => void;
  onCreateAccount?: () => void;
}

export const Page = ({
  user,
  onLogin = () => { },
  onLogout = () => { },
  onCreateAccount = () => { },
}: PageProps) => (
  <ScrollView>
    <Header
      user={user}
      onLogin={onLogin}
      onLogout={onLogout}
      onCreateAccount={onCreateAccount}
    />
    <View style={styles.section}>
      <Text role="heading" style={styles.h2}>
        Pages in Storybook
      </Text>
      <Text style={styles.p}>
        We recommend building UIs with a{" "}
        <Text
          style={[styles.a, { fontWeight: "bold" }]}
          role="link"
          onPress={() => Linking.openURL("https://componentdriven.org")}
        >
          component-driven
        </Text>{" "}
        process starting with atomic components and ending with pages.
      </Text>
      <Text style={styles.p}>
        Render pages with mock data. This makes it easy to build and review page
        states without needing to navigate to them in your app. Here are some
        handy patterns for managing page data in Storybook:
      </Text>
      <View style={styles.ul}>
        <Text style={styles.li}>
          • Use a higher-level connected component. Storybook helps you compose
          such data from the &quot;args&quot; of child component stories.
        </Text>
        <Text style={styles.li}>
          • Assemble data in the page component from your services. You can mock
          these services out using Storybook.
        </Text>
      </View>
      <Text style={styles.p}>
        Get a guided tutorial on component-driven development at{" "}
        <Text
          style={styles.a}
          role="link"
          onPress={() =>
            Linking.openURL("https://storybook.js.org/tutorials/")
          }
        >
          Storybook tutorials
        </Text>
        . Read more in the{" "}
        <Text
          style={styles.a}
          role="link"
          onPress={() => Linking.openURL("https://storybook.js.org/docs")}
        >
          docs
        </Text>
        .
      </Text>
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  section: {
    fontSize: 14,
    lineHeight: 24,
    paddingVertical: 48,
    paddingHorizontal: 20,
    color: "#333",
  },
  h2: {
    fontWeight: "900",
    fontSize: 32,
    marginBottom: 8,
  },
  p: {
    marginVertical: 12,
    color: "#333333",
    fontSize: 14,
    lineHeight: 22,
    flexShrink: 1,
  },
  a: {
    color: "#007AFF",
  },
  ul: {
    gap: 8,
    marginVertical: 8,
  },
  li: {
    fontSize: 14,
    color: "#333333",
    lineHeight: 22,
    flexShrink: 1,
  },
});
