import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Alert } from "../../Alert/Alert";
import { Button } from "../../Button/Button";
import { Checkbox } from "../../Checkbox/Checkbox";
import { Divider } from "../../Divider/Divider";
import { Input } from "../../Form/Input/Input";

export interface SignupProps {
  name?: string;
  email?: string;
  nameError?: string;
  emailError?: string;
  passwordError?: string;
  confirmPasswordError?: string;
  formError?: string;
  isSubmitting?: boolean;
  isSuccess?: boolean;
  termsAccepted?: boolean;
  onSubmit?: (name: string, email: string, password: string) => void;
  onNavigateToLogin?: () => void;
}

export const Signup = ({
  name,
  email,
  nameError,
  emailError,
  passwordError,
  confirmPasswordError,
  formError,
  isSubmitting = false,
  isSuccess = false,
  termsAccepted = false,
  onNavigateToLogin,
}: SignupProps) => (
  <ScrollView
    style={styles.scroll}
    contentContainerStyle={styles.container}
    keyboardShouldPersistTaps="handled"
  >
    <View style={styles.logoArea}>
      <Text style={styles.logo}>Acme</Text>
      <Text style={styles.subtitle}>Create your account</Text>
    </View>

    {isSuccess ? (
      <Alert
        variant="success"
        title="Welcome aboard!"
        message="Your account has been created. You can now sign in."
        style={styles.alert}
      />
    ) : (
      <>
        <View style={styles.fields}>
          <Input
            label="Full name"
            value={name ?? ""}
            placeholder="Jane Doe"
            autoCapitalize="words"
            error={nameError}
          />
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
          <Input
            label="Confirm password"
            secureTextEntry
            value=""
            placeholder="••••••••"
            error={confirmPasswordError}
          />
        </View>

        <Checkbox
          checked={termsAccepted}
          label="I agree to the Terms of Service and Privacy Policy"
          style={styles.terms}
        />

        {formError ? (
          <Alert variant="error" message={formError} style={styles.alert} />
        ) : null}

        <Button
          primary
          label={isSubmitting ? "Creating account…" : "Create Account"}
          style={styles.submitButton}
        />
      </>
    )}

    <Divider style={styles.divider} />

    <View style={styles.loginRow}>
      <Text style={styles.loginText}>Already have an account?</Text>
      <Button
        secondary
        size="small"
        label="Sign in"
        onPress={onNavigateToLogin}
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
    paddingTop: 40,
    paddingBottom: 32,
  },
  logoArea: {
    alignItems: "center",
    marginBottom: 32,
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
  terms: {
    marginTop: 16,
  },
  alert: {
    marginTop: 12,
  },
  submitButton: {
    alignSelf: "stretch",
    marginTop: 20,
  },
  divider: {
    marginVertical: 24,
  },
  loginRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  loginText: {
    fontSize: 14,
    color: "#8E8E93",
  },
});
