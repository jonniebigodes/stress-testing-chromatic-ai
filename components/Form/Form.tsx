import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Button } from "../Button/Button";

export interface FormProps {
  /** Form title */
  title?: string;
  /** Form description */
  description?: string;
  /** Form children (inputs, labels, etc.) */
  children: ReactNode;
  /** Callback when form is submitted */
  onSubmit?: () => void;
  /** Submit button text */
  submitText?: string;
  /** Whether the form is submitting */
  isSubmitting?: boolean;
  /** Cancel button text */
  cancelText?: string;
  /** Callback when cancel is pressed */
  onCancel?: () => void;
  /** Show cancel button */
  showCancel?: boolean;
  /** Custom footer content */
  footer?: ReactNode;
  /** Whether to show buttons in footer */
  showButtons?: boolean;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Form wrapper component with title, description, and action buttons */
export const Form = ({
  title,
  description,
  children,
  onSubmit,
  submitText = "Submit",
  isSubmitting = false,
  cancelText = "Cancel",
  onCancel,
  showCancel = false,
  footer,
  showButtons = true,
  style,
}: FormProps) => {
  return (
    <ScrollView
      style={[styles.container, style]}
      contentContainerStyle={styles.content}
    >
      {title && <Text style={styles.title}>{title}</Text>}
      {description && <Text style={styles.description}>{description}</Text>}

      <View style={styles.fields}>{children}</View>

      {(showButtons || footer) && (
        <View style={styles.footer}>
          {showButtons && (
            <View style={styles.buttons}>
              {showCancel && onCancel && (
                <Button
                  label={cancelText}
                  onPress={onCancel}
                  type="secondary"
                  style={[styles.button, showCancel && styles.cancelButton]}
                />
              )}
              <Button
                label={isSubmitting ? "Submitting..." : submitText}
                onPress={onSubmit}
                disabled={isSubmitting}
                style={styles.button}
              />
            </View>
          )}
          {footer}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#8E8E93",
    marginBottom: 24,
  },
  fields: {
    gap: 16,
  },
  footer: {
    marginTop: 24,
    gap: 16,
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
  },
  cancelButton: {
    flex: 0.4,
  },
});
