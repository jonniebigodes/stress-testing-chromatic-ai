import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Alert } from "../../Alert/Alert";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { Footer } from "../../Footer/Footer";
import { Spinner } from "../../Spinner/Spinner";
import { Switch } from "../../Switch/Switch";

export type TwoFactorMethod = "app" | "sms" | "email";

export interface ActiveSession {
  id: string;
  device: string;
  location: string;
  lastSeen: string;
  isCurrent: boolean;
}

export interface SecurityProps {
  isSavingPassword?: boolean;
  passwordSuccess?: boolean;
  passwordError?: string;
  twoFactorEnabled?: boolean;
  twoFactorMethod?: TwoFactorMethod | null;
  isTogglingTwoFactor?: boolean;
  sessions?: ActiveSession[];
  isRevokingSession?: string | null;
  sessionsError?: string;
  isLoading?: boolean;
  onSavePassword?: (current: string, next: string) => void;
  onToggleTwoFactor?: (enabled: boolean) => void;
  onRevokeSession?: (sessionId: string) => void;
  onRevokeAllSessions?: () => void;
  onNavigateBack?: () => void;
}

const TWO_FACTOR_METHOD_LABEL: Record<TwoFactorMethod, string> = {
  app: "Authenticator App",
  sms: "SMS",
  email: "Email",
};

const DEFAULT_SESSIONS: ActiveSession[] = [
  { id: "1", device: "iPhone 15 Pro", location: "London, UK", lastSeen: "Active now", isCurrent: true },
  { id: "2", device: "MacBook Pro 14\"", location: "London, UK", lastSeen: "2 hours ago", isCurrent: false },
  { id: "3", device: "iPad Air", location: "Manchester, UK", lastSeen: "3 days ago", isCurrent: false },
];

export const Security = ({
  isSavingPassword = false,
  passwordSuccess = false,
  passwordError,
  twoFactorEnabled = false,
  twoFactorMethod = null,
  isTogglingTwoFactor = false,
  sessions,
  isRevokingSession = null,
  sessionsError,
  isLoading = false,
  onSavePassword,
  onToggleTwoFactor,
  onRevokeSession,
  onRevokeAllSessions,
  onNavigateBack,
}: SecurityProps) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const sessionList = sessions ?? DEFAULT_SESSIONS;

  const handleSavePassword = () => {
    if (newPassword !== confirmPassword) return;
    (onSavePassword ?? (() => {}))(currentPassword, newPassword);
  };

  return (
    <ScrollView style={styles.scroll}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Security</Text>
        <Button label="← Back" onPress={onNavigateBack ?? (() => {})} />
      </View>

      <Divider />

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading security settings…</Text>
        </View>
      ) : (
        <>
          {/* Change Password */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Change Password</Text>
            <TextInput
              style={styles.passwordInput}
              value={currentPassword}
              onChangeText={setCurrentPassword}
              placeholder="Current password"
              placeholderTextColor="#8E8E93"
              secureTextEntry
              autoCapitalize="none"
            />
            <TextInput
              style={styles.passwordInput}
              value={newPassword}
              onChangeText={setNewPassword}
              placeholder="New password"
              placeholderTextColor="#8E8E93"
              secureTextEntry
              autoCapitalize="none"
            />
            <TextInput
              style={styles.passwordInput}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm new password"
              placeholderTextColor="#8E8E93"
              secureTextEntry
              autoCapitalize="none"
            />
            {newPassword.length > 0 &&
              confirmPassword.length > 0 &&
              newPassword !== confirmPassword ? (
              <Alert variant="error" message="Passwords do not match." />
            ) : null}
            {passwordError ? (
              <Alert variant="error" message={passwordError} />
            ) : null}
            {passwordSuccess ? (
              <Alert variant="success" message="Password changed successfully." />
            ) : null}
            <Button
              primary
              label={isSavingPassword ? "Saving…" : "Change Password"}
              onPress={handleSavePassword}
              style={styles.fullWidth}
            />
            {isSavingPassword ? (
              <View style={styles.centeredRow}>
                <Spinner size="small" />
              </View>
            ) : null}
          </View>

          <Divider style={styles.sectionDivider} />

          {/* Two-Factor Authentication */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Two-Factor Authentication</Text>
            <View style={styles.twoFactorRow}>
              <View style={styles.twoFactorInfo}>
                <Text style={styles.twoFactorLabel}>
                  {twoFactorEnabled ? "Enabled" : "Disabled"}
                </Text>
                {twoFactorEnabled && twoFactorMethod ? (
                  <Badge
                    label={TWO_FACTOR_METHOD_LABEL[twoFactorMethod]}
                    variant="primary"
                    size="small"
                  />
                ) : null}
              </View>
              <Switch
                isOn={twoFactorEnabled}
                onChange={(v) => (onToggleTwoFactor ?? (() => {}))(v)}
              />
            </View>
            {isTogglingTwoFactor ? (
              <View style={styles.centeredRow}>
                <Spinner size="small" />
              </View>
            ) : null}
            <Alert
              variant="info"
              message="Two-factor authentication adds an extra layer of security to your account."
            />
          </View>

          <Divider style={styles.sectionDivider} />

          {/* Active Sessions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Sessions</Text>
            {sessionsError ? (
              <Alert variant="error" message={sessionsError} />
            ) : null}
            {sessionList.map((session, index) => (
              <View key={session.id}>
                {index > 0 ? <Divider /> : null}
                <View style={styles.sessionRow}>
                  <View style={styles.sessionInfo}>
                    <View style={styles.sessionDeviceRow}>
                      <Text style={styles.sessionDevice}>{session.device}</Text>
                      {session.isCurrent ? (
                        <Badge label="This device" variant="success" size="small" />
                      ) : null}
                    </View>
                    <Text style={styles.sessionLocation}>{session.location}</Text>
                    <Text style={styles.sessionLastSeen}>{session.lastSeen}</Text>
                  </View>
                  {!session.isCurrent ? (
                    <Button
                      label={isRevokingSession === session.id ? "Revoking…" : "Revoke"}
                      onPress={() => (onRevokeSession ?? (() => {}))(session.id)}
                    />
                  ) : null}
                </View>
              </View>
            ))}
            {sessionList.filter((s) => !s.isCurrent).length > 0 ? (
              <Button
                backgroundColor="#FF3B30"
                label="Revoke All Other Sessions"
                onPress={onRevokeAllSessions ?? (() => {})}
                style={styles.fullWidth}
              />
            ) : null}
          </View>
        </>
      )}

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="Keep your account secure" align="center" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#000000",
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
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 4,
  },
  sectionDivider: {
    marginTop: 12,
  },
  passwordInput: {
    height: 44,
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#000000",
  },
  fullWidth: {
    width: "100%",
  },
  centeredRow: {
    alignItems: "center",
    paddingVertical: 4,
  },
  twoFactorRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  twoFactorInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  twoFactorLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
  },
  sessionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
  },
  sessionInfo: {
    flex: 1,
    gap: 2,
  },
  sessionDeviceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  sessionDevice: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
  },
  sessionLocation: {
    fontSize: 13,
    color: "#8E8E93",
  },
  sessionLastSeen: {
    fontSize: 12,
    color: "#8E8E93",
  },
  footerDivider: {
    marginTop: 16,
  },
});
