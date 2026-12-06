import { useTheme } from "@/hooks/use-theme";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Accordion } from "../../Accordion/Accordion";
import { Alert } from "../../Alert/Alert";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { Pill } from "../../Pill/Pill";
import { Spinner } from "../../Spinner/Spinner";
import { Switch } from "../../Switch/Switch";

export interface SettingsValues {
  notificationsEnabled: boolean;
  emailAlertsEnabled: boolean;
  marketingEnabled: boolean;
  darkModeEnabled: boolean;
  locationEnabled: boolean;
  analyticsEnabled: boolean;
  autoUpdateEnabled: boolean;
  fontSize: "small" | "medium" | "large";
}

export interface SettingsProps {
  settings?: SettingsValues;
  isSaving?: boolean;
  saveSuccess?: boolean;
  saveError?: string;
  onToggle?: (key: string, value: boolean) => void;
  onFontSizeChange?: (size: "small" | "medium" | "large") => void;
  onClearCache?: () => void;
  onDeleteAccount?: () => void;
  onNavigateBack?: () => void;
}

const DEFAULT_SETTINGS: SettingsValues = {
  notificationsEnabled: true,
  emailAlertsEnabled: true,
  marketingEnabled: false,
  darkModeEnabled: false,
  locationEnabled: true,
  analyticsEnabled: true,
  autoUpdateEnabled: true,
  fontSize: "medium",
};

const FONT_SIZES: ("small" | "medium" | "large")[] = ["small", "medium", "large"];

export const Settings = ({
  settings,
  isSaving = false,
  saveSuccess = false,
  saveError,
  onToggle,
  onFontSizeChange,
  onClearCache,
  onDeleteAccount,
  onNavigateBack,
}: SettingsProps) => {
  const s = settings ?? DEFAULT_SETTINGS;
  const theme = useTheme();

  return (
    <ScrollView style={[styles.scroll, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Button secondary size="small" label="← Back" onPress={onNavigateBack} />
        <Text style={[styles.headerTitle, { color: theme.text }]}>Settings</Text>
      </View>
      <Divider style={styles.headerDivider} />

      {saveSuccess ? (
        <Alert
          variant="success"
          message="Settings saved successfully."
          style={styles.statusAlert}
        />
      ) : null}

      {saveError ? (
        <Alert
          variant="error"
          message={saveError}
          style={styles.statusAlert}
        />
      ) : null}

      {isSaving ? (
        <View style={styles.savingRow}>
          <Spinner size="small" />
          <Text style={[styles.savingText, { color: theme.textMuted }]}>Saving…</Text>
        </View>
      ) : null}

      <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>Notifications</Text>
      <View style={styles.switchGroup}>
        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.text }]}>Push Notifications</Text>
          <Switch
            isOn={s.notificationsEnabled}
            onChange={(v) => onToggle?.("notificationsEnabled", v)}
          />
        </View>
        <Divider />
        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.text }]}>Email Alerts</Text>
          <Switch
            isOn={s.emailAlertsEnabled}
            onChange={(v) => onToggle?.("emailAlertsEnabled", v)}
          />
        </View>
        <Divider />
        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.text }]}>Marketing Emails</Text>
          <Switch
            isOn={s.marketingEnabled}
            onChange={(v) => onToggle?.("marketingEnabled", v)}
          />
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>Privacy</Text>
      <View style={styles.switchGroup}>
        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.text }]}>Location Services</Text>
          <Switch
            isOn={s.locationEnabled}
            onChange={(v) => onToggle?.("locationEnabled", v)}
          />
        </View>
        <Divider />
        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.text }]}>Analytics</Text>
          <Switch
            isOn={s.analyticsEnabled}
            onChange={(v) => onToggle?.("analyticsEnabled", v)}
          />
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>Appearance</Text>
      <View style={styles.switchGroup}>
        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.text }]}>Dark Mode</Text>
          <Switch
            isOn={s.darkModeEnabled}
            onChange={(v) => onToggle?.("darkModeEnabled", v)}
          />
        </View>
        <Divider />
        <View style={styles.fontSizeRow}>
          <Text style={[styles.switchLabel, { color: theme.text }]}>Font Size</Text>
          <View style={styles.fontSizePills}>
            {FONT_SIZES.map((size) => (
              <Pill
                key={size}
                label={size.charAt(0).toUpperCase() + size.slice(1)}
                variant={s.fontSize === size ? "primary" : "default"}
                size="small"
                onPress={() => onFontSizeChange?.(size)}
              />
            ))}
          </View>
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>Data</Text>
      <View style={styles.accordionWrapper}>
        <Accordion
          variant="bordered"
          items={[
            {
              title: "Cache",
              content: (
                <View style={styles.accordionContent}>
                  <Text style={[styles.accordionText, { color: theme.textMuted }]}>
                    Cache size: 24 MB
                  </Text>
                  <Button
                    secondary
                    size="small"
                    label="Clear Cache"
                    onPress={onClearCache}
                    style={styles.clearButton}
                  />
                </View>
              ),
            },
            {
              title: "Export Data",
              content: (
                <View>
                  <Text style={[styles.accordionText, { color: theme.textMuted }]}>
                    Download a copy of your data.
                  </Text>
                </View>
              ),
            },
          ]}
        />
      </View>

      <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>Danger Zone</Text>
      <View style={styles.dangerZone}>
        <Alert
          variant="warning"
          message="Deleting your account is permanent and cannot be undone."
          style={styles.dangerAlert}
        />
        <Button
          backgroundColor={theme.danger}
          primary
          label="Delete Account"
          onPress={onDeleteAccount}
          style={styles.fullWidth}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    gap: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
  },
  headerDivider: {
    marginBottom: 8,
  },
  statusAlert: {
    marginHorizontal: 20,
    marginBottom: 12,
  },
  savingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  savingText: {
    fontSize: 14,
  },
  sectionLabel: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  switchGroup: {
    paddingHorizontal: 20,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },
  switchLabel: {
    fontSize: 14,
  },
  fontSizeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },
  fontSizePills: {
    flexDirection: "row",
    gap: 8,
  },
  accordionWrapper: {
    paddingHorizontal: 20,
  },
  accordionContent: {
    gap: 8,
  },
  accordionText: {
    fontSize: 13,
  },
  clearButton: {
    alignSelf: "flex-start",
  },
  dangerZone: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 12,
  },
  dangerAlert: {
    marginBottom: 0,
  },
  fullWidth: {
    alignSelf: "stretch",
  },
});
