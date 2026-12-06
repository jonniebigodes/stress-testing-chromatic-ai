import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Accordion } from "../../Accordion/Accordion";
import { Alert } from "../../Alert/Alert";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { Footer } from "../../Footer/Footer";
import { Pill } from "../../Pill/Pill";
import { Spinner } from "../../Spinner/Spinner";

export type ErrorVariant =
  | "generic"
  | "network"
  | "server"
  | "permission"
  | "timeout";

export interface ErrorProps {
  variant?: ErrorVariant;
  title?: string;
  message?: string;
  errorDetail?: string;
  errorCode?: string;
  isRetrying?: boolean;
  canRetry?: boolean;
  onRetry?: () => void;
  onGoHome?: () => void;
  onContactSupport?: () => void;
}

const VARIANT_CONTENT: Record<
  ErrorVariant,
  { title: string; message: string }
> = {
  generic: {
    title: "Something went wrong",
    message: "An unexpected error occurred. Please try again.",
  },
  network: {
    title: "Connection error",
    message:
      "Unable to connect. Check your internet connection and try again.",
  },
  server: {
    title: "Server error",
    message:
      "Our servers are having trouble. Please try again in a moment.",
  },
  permission: {
    title: "Access denied",
    message: "You don't have permission to view this content.",
  },
  timeout: {
    title: "Request timed out",
    message: "The request took too long. Please try again.",
  },
};

export const Error = ({
  variant = "generic",
  title,
  message,
  errorDetail,
  errorCode,
  isRetrying = false,
  canRetry = true,
  onRetry,
  onGoHome,
  onContactSupport,
}: ErrorProps) => {
  const content = VARIANT_CONTENT[variant];
  const alertVariant = variant === "permission" ? "warning" : "error";

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
    >
      <Alert
        variant={alertVariant}
        title={title ?? content.title}
        message={message ?? content.message}
        style={styles.alert}
      />

      {errorCode ? (
        <Pill
          variant="error"
          outline
          label={`Error: ${errorCode}`}
          style={styles.pill}
        />
      ) : null}

      {errorDetail ? (
        <Accordion
          variant="bordered"
          items={[
            {
              title: "Technical Details",
              content: (
                <Text style={styles.detailText}>{errorDetail}</Text>
              ),
            },
          ]}
          style={styles.accordion}
        />
      ) : null}

      <View style={styles.actions}>
        {canRetry !== false ? (
          <Button
            primary
            label={isRetrying ? "Retrying…" : "Try Again"}
            onPress={onRetry}
            style={styles.fullWidth}
          />
        ) : null}
        <Button
          secondary
          label="Go Home"
          onPress={onGoHome}
          style={styles.fullWidth}
        />
        <Button
          secondary
          label="Contact Support"
          onPress={onContactSupport}
          style={styles.fullWidth}
        />
      </View>

      {isRetrying ? <Spinner style={styles.spinner} /> : null}

      <Divider style={styles.divider} />
      <Footer variant="minimal" text="Acme © 2024" align="center" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    alignItems: "center",
  },
  alert: {
    width: "100%",
    marginBottom: 24,
  },
  pill: {
    marginBottom: 16,
  },
  accordion: {
    width: "100%",
    marginBottom: 24,
  },
  detailText: {
    fontSize: 12,
    color: "#8E8E93",
    lineHeight: 18,
  },
  actions: {
    gap: 12,
    width: "100%",
    marginTop: 8,
  },
  fullWidth: {
    alignSelf: "stretch",
  },
  spinner: {
    marginTop: 16,
  },
  divider: {
    marginTop: 32,
    width: "100%",
  },
});
