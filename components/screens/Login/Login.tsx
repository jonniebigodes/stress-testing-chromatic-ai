import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Alert } from "../../Alert/Alert";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { Input } from "../../Form/Input/Input";
import { Spinner } from "../../Spinner/Spinner";

export interface LoginProps {
  email?: string;
  emailError?: string;
  passwordError?: string;
  formError?: string;
  isSubmitting?: boolean;
  isSuccess?: boolean;
  onSubmit?: (email: string, password: string) => void;
  onNavigateToSignup?: () => void;
  onForgotPassword?: () => void;
}

export const Login = ({
  email,
  emailError,
  passwordError,
  formError,
  isSubmitting = false,
  isSuccess = false,
  onNavigateToSignup,
  onForgotPassword,
}: LoginProps) => (
  <ScrollView
    style={styles.scroll}
    contentContainerStyle={styles.container}
    keyboardShouldPersistTaps="handled"
  >
    <View style={styles.logoArea}>
      <Text style={styles.logo}>Acme</Text>
      <Text style={styles.subtitle}>Sign in to your account</Text>
    </View>

    {isSuccess ? (
      <Alert
        variant="success"
        title="Welcome back!"
        message="You have successfully signed in."
        style={styles.alert}
      />
    ) : (
      <>
        <View style={styles.fields}>
          <Input
            label="Email address"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email ?? ""}
            placeholder="you@example.com"
            error={emailError}
          />
          <Input
            label="Password"
            secureTextEntry
            value=""
            placeholder="••••••••"
            error={passwordError}
          />
        </View>

        <Text
          style={styles.forgotPassword}
          onPress={onForgotPassword}
        >
          Forgot password?
        </Text>

        {formError ? (
          <Alert
            variant="error"
            message={formError}
            style={styles.alert}
          />
        ) : null}

        <View style={styles.submitArea}>
          <Button
            primary
            label={isSubmitting ? "Signing in…" : "Sign In"}
            style={styles.fullWidth}
          />
          {isSubmitting ? <Spinner style={styles.spinner} /> : null}
        </View>
      </>
    )}

    <Divider style={styles.divider} />

    <View style={styles.signupRow}>
      <Text style={styles.signupText}>Don&apos;t have an account?</Text>
      <Button
        secondary
        size="small"
        label="Create account"
        onPress={onNavigateToSignup}
      />
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 32,
  },
  logoArea: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    fontSize: 36,
    fontWeight: "900",
    color: "#007AFF",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
    marginTop: 8,
  },
  fields: {
    gap: 16,
  },
  forgotPassword: {
    textAlign: "right",
    color: "#007AFF",
    fontSize: 14,
    marginTop: 8,
    marginBottom: 24,
  },
  alert: {
    marginBottom: 16,
  },
  submitArea: {
    gap: 12,
  },
  fullWidth: {
    alignSelf: "stretch",
  },
  spinner: {
    marginTop: 4,
  },
  divider: {
    marginVertical: 24,
  },
  signupRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  signupText: {
    fontSize: 14,
    color: "#8E8E93",
  },
});
