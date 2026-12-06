import { useState } from "react";

import { Linking, StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/hooks/use-theme";
import { Header } from "../Header/Header";

export type PageProps = {
  user?: { name: string };
  error?: string;
};

export const Page = ({ user: initialUser, error }: PageProps) => {
  const [user, setUser] = useState<{ name: string } | undefined>(initialUser);
  const theme = useTheme();

  if (error) {
    return (
      <View style={[styles.errorContainer, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorTitle, { color: theme.danger }]}>Something went wrong</Text>
        <Text style={[styles.errorMessage, { color: theme.textMuted }]}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Header
        user={user}
        onLogin={() => setUser({ name: "Jane Doe" })}
        onLogout={() => setUser(undefined)}
        onCreateAccount={() => setUser({ name: "Jane Doe" })}
      />

      <View style={styles.section}>
        <Text role="heading" style={[styles.h2, { color: theme.text }]}>
          Pages in Storybook
        </Text>
        <Text style={[styles.p, { color: theme.textMuted }]}>
          We recommend building UIs with a{" "}
          <Text
            style={[styles.a, { color: theme.link, fontWeight: "bold" }]}
            role="link"
            onPress={() => {
              Linking.openURL("https://componentdriven.org");
            }}
          >
            <Text>component-driven</Text>
          </Text>{" "}
          process starting with atomic components and ending with pages.
        </Text>
        <Text style={[styles.p, { color: theme.textMuted }]}>
          Render pages with mock data. This makes it easy to build and review
          page states without needing to navigate to them in your app. Here are
          some handy patterns for managing page data in Storybook:
        </Text>
        <View>
          <Text style={{ color: theme.text }}>
            Use a higher-level connected component. Storybook helps you compose
            such data from the &quot;args&quot; of child component stories
          </Text>
          <Text style={{ color: theme.text }}>
            Assemble data in the page component from your services. You can mock
            these services out using Storybook.
          </Text>
        </View>
        <Text style={[styles.p, { color: theme.textMuted }]}>
          Get a guided tutorial on component-driven development at{" "}
          <Text
            style={[styles.a, { color: theme.link }]}
            role="link"
            onPress={() => {
              Linking.openURL("https://storybook.js.org/tutorials/");
            }}
          >
            Storybook tutorials
          </Text>
          . Read more in the{" "}
          <Text
            style={[styles.a, { color: theme.link }]}
            role="link"
            onPress={() => {
              Linking.openURL("https://storybook.js.org/docs");
            }}
          >
            docs
          </Text>
          .
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    fontFamily: "'Nunito Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif",
    fontSize: 14,
    lineHeight: 24,
    paddingVertical: 48,
    paddingHorizontal: 20,
    marginHorizontal: "auto",
    maxWidth: 600,
  },

  h2: {
    fontWeight: "900",
    fontSize: 32,
    lineHeight: 1,
    marginBottom: 4,
    flexShrink: 1,
  },

  p: {
    marginVertical: 16,
    marginHorizontal: 0,
    flexShrink: 1,
  },

  a: {
    textDecorationLine: "underline",
  },

  ul: {
    paddingLeft: 30,
    marginVertical: 16,
  },

  li: {
    marginBottom: 8,
  },

  tip: {
    alignSelf: "flex-start",
    borderRadius: 16,
    backgroundColor: "#e7fdd8",
    paddingVertical: 4,
    paddingHorizontal: 12,
    marginRight: 10,
    marginBottom: 4,
  },
  tipText: {
    fontSize: 11,
    lineHeight: 12,
    fontWeight: "700",
    color: "#66bf3c",
  },

  tipWrapper: {
    fontSize: 13,
    lineHeight: 20,
    marginTop: 40,
    marginBottom: 40,
    flexDirection: "row",
    flexWrap: "wrap",
  },

  tipWrapperSvg: {
    height: 12,
    width: 12,
    marginRight: 4,
    marginTop: 3,
  },

  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
    paddingHorizontal: 20,
  },

  errorTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },

  errorMessage: {
    fontSize: 14,
    textAlign: "center",
  },
});
