import { StyleSheet, Text, View } from "react-native";
import { Button } from "../../Button/Button";
import { Card } from "../../Card/Card";
import { Divider } from "../../Divider/Divider";
import { Footer } from "../../Footer/Footer";

export interface NotFoundProps {
  path?: string;
  title?: string;
  message?: string;
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  onGoHome?: () => void;
  onGoBack?: () => void;
}

export const NotFound = ({
  path,
  title,
  message,
  primaryActionLabel,
  secondaryActionLabel,
  onGoHome,
  onGoBack,
}: NotFoundProps) => (
  <View style={styles.root}>
    <View style={styles.content}>
      <Text style={styles.errorCode}>404</Text>
      <Text style={styles.title}>{title ?? "Page not found"}</Text>
      <Text style={styles.message}>
        {message ??
          "The page you're looking for doesn't exist or has been moved."}
      </Text>

      {path ? (
        <Card variant="outlined" style={styles.pathCard}>
          <Text style={styles.pathLabel}>Requested path:</Text>
          <Text style={styles.pathValue}>{path}</Text>
        </Card>
      ) : null}

      <View style={styles.buttons}>
        <Button
          primary
          label={primaryActionLabel ?? "Go Home"}
          onPress={onGoHome}
          style={styles.fullWidth}
        />
        <Button
          secondary
          label={secondaryActionLabel ?? "Go Back"}
          onPress={onGoBack}
          style={styles.fullWidth}
        />
      </View>
    </View>

    <Divider />
    <Footer variant="minimal" text="Acme © 2024" align="center" />
  </View>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  errorCode: {
    fontSize: 80,
    fontWeight: "900",
    color: "#E5E5EA",
    textAlign: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
    textAlign: "center",
    marginTop: 8,
  },
  message: {
    fontSize: 14,
    color: "#8E8E93",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 22,
  },
  pathCard: {
    marginTop: 20,
    width: "100%",
    padding: 12,
  },
  pathLabel: {
    fontSize: 12,
    color: "#8E8E93",
  },
  pathValue: {
    fontSize: 13,
    color: "#333333",
    marginTop: 4,
  },
  buttons: {
    gap: 12,
    marginTop: 32,
    width: "100%",
  },
  fullWidth: {
    alignSelf: "stretch",
  },
});
