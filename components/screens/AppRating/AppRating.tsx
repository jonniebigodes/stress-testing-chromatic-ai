import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Alert } from "../../Alert/Alert";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { Textarea } from "../../Form/Textarea/Textarea";
import { Rating } from "../../Rating/Rating";
import { Spinner } from "../../Spinner/Spinner";

export interface AppRatingProps {
  /** Screen heading */
  title?: string;
  /** Screen subheading */
  subtitle?: string;
  /** Name of the app being rated */
  appName?: string;
  /** Preset star rating (0 = none, 1–5) */
  rating?: number;
  /** Preset comment text */
  comment?: string;
  /** Placeholder text for the comment field */
  commentPlaceholder?: string;
  /** Maximum characters allowed in the comment */
  maxCommentLength?: number;
  /** Show character counter below the comment field */
  showCommentCounter?: boolean;
  /** Size of the rating stars */
  ratingSize?: "small" | "medium" | "large";
  /** Color variant for filled stars */
  ratingVariant?: "default" | "success" | "warning" | "error";
  /** Disables all interaction */
  disabled?: boolean;
  /** Makes the rating display-only without dimming */
  readOnly?: boolean;
  /** Whether a star selection is required before submitting */
  ratingRequired?: boolean;
  /** Whether the form is currently being submitted */
  isSubmitting?: boolean;
  /** Whether the form was successfully submitted */
  isSuccess?: boolean;
  /** Error message shown in an alert below the form */
  errorMessage?: string;
  /** Label for the primary submit button */
  submitLabel?: string;
  /** Show a secondary cancel button */
  showCancel?: boolean;
  /** Label for the cancel button */
  cancelLabel?: string;
  /** Called with (rating, comment) when the user presses submit */
  onSubmit?: (rating: number, comment: string) => void;
  /** Called when the user presses cancel */
  onCancel?: () => void;
}

export const AppRating = ({
  title = "Rate Your Experience",
  subtitle = "Tell us what you think",
  appName,
  rating = 0,
  comment = "",
  commentPlaceholder = "Share your thoughts (optional)…",
  maxCommentLength,
  showCommentCounter = false,
  ratingSize = "large",
  ratingVariant = "default",
  disabled = false,
  readOnly = false,
  ratingRequired = false,
  isSubmitting = false,
  isSuccess = false,
  errorMessage,
  submitLabel = "Submit Rating",
  showCancel = false,
  cancelLabel = "Cancel",
  onSubmit,
  onCancel,
}: AppRatingProps) => {
  const [selectedRating, setSelectedRating] = useState(rating);
  const [commentText, setCommentText] = useState(comment);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (ratingRequired && selectedRating === 0) {
      setValidationError("Please select a star rating before submitting.");
      return;
    }
    setValidationError(null);
    onSubmit?.(selectedRating, commentText);
  };

  const handleRatingChange = (value: number) => {
    setSelectedRating(value);
    if (validationError) setValidationError(null);
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {appName ? <Text style={styles.appName}>{appName}</Text> : null}
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      {isSuccess ? (
        <Alert
          variant="success"
          title="Thank you for your feedback!"
          message="Your rating has been submitted successfully."
          style={styles.alert}
        />
      ) : (
        <>
          <View style={styles.ratingSection}>
            <Text style={styles.sectionLabel}>Your Rating</Text>
            <Rating
              value={selectedRating}
              onChange={handleRatingChange}
              size={ratingSize}
              variant={ratingVariant}
              disabled={disabled}
              readOnly={readOnly}
              showLabel
              style={styles.stars}
            />
            {validationError ? (
              <Text style={styles.validationError}>{validationError}</Text>
            ) : null}
          </View>

          <Divider style={styles.divider} />

          <View style={styles.commentSection}>
            <Text style={styles.sectionLabel}>Your Comment</Text>
            <Textarea
              placeholder={commentPlaceholder}
              value={commentText}
              onChangeText={setCommentText}
              disabled={disabled || readOnly}
              rows={5}
              maxLength={maxCommentLength}
              showCounter={showCommentCounter}
            />
          </View>

          {errorMessage ? (
            <Alert
              variant="error"
              message={errorMessage}
              style={styles.alert}
            />
          ) : null}

          <View style={styles.actions}>
            <Button
              primary
              label={isSubmitting ? "Submitting…" : submitLabel}
              onPress={handleSubmit}
              style={styles.fullWidth}
            />
            {isSubmitting ? (
              <Spinner style={styles.spinner} />
            ) : null}
            {showCancel ? (
              <Button
                label={cancelLabel}
                onPress={onCancel}
                style={styles.fullWidth}
              />
            ) : null}
          </View>
        </>
      )}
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
    paddingTop: 40,
    paddingBottom: 32,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000000",
    textAlign: "center",
  },
  appName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#007AFF",
    marginTop: 6,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#8E8E93",
    textAlign: "center",
    marginTop: 8,
  },
  ratingSection: {
    alignItems: "center",
    gap: 12,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
  },
  stars: {
    alignSelf: "center",
  },
  validationError: {
    fontSize: 13,
    color: "#FF3B30",
    textAlign: "center",
  },
  divider: {
    marginVertical: 24,
  },
  commentSection: {
    gap: 8,
  },
  alert: {
    marginTop: 16,
  },
  actions: {
    marginTop: 24,
    gap: 12,
    alignItems: "stretch",
  },
  fullWidth: {
    alignSelf: "stretch",
  },
  spinner: {
    alignSelf: "center",
  },
});
