import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export interface TagProps {
  /** Tag variant determines the color scheme */
  variant?: "default" | "success" | "warning" | "error" | "info" | "primary";
  /** Tag size */
  size?: "small" | "medium" | "large";
  /** Tag label text */
  label: string;
  /** Show outlined style instead of filled */
  outlined?: boolean;
  /** Make tag rounded */
  rounded?: boolean;
  /** Show close button */
  closable?: boolean;
  /** Disable the tag */
  disabled?: boolean;
  /** Show icon prefix */
  showIcon?: boolean;
  /** Make tag bold */
  bold?: boolean;
  /** Custom background color (overrides variant) */
  backgroundColor?: string;
  /** Custom text color */
  textColor?: string;
  /** Click handler */
  onPress?: () => void;
  /** Close handler */
  onClose?: () => void;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

export const Tag = ({
  variant = "default",
  size = "medium",
  label,
  outlined = false,
  rounded = false,
  closable = false,
  disabled = false,
  showIcon = false,
  bold = false,
  backgroundColor,
  textColor,
  onPress,
  onClose,
  style,
}: TagProps) => {
  const variantStyle = outlined
    ? outlinedVariantStyles[variant]
    : filledVariantStyles[variant];
  const textVariantStyle = outlined
    ? outlinedTextStyles[variant]
    : filledTextStyles[variant];
  const sizeStyle = sizeStyles[size];
  const textSizeStyle = textSizeStyles[size];

  const TagWrapper = onPress ? TouchableOpacity : View;

  return (
    <TagWrapper
      style={[
        styles.tag,
        variantStyle,
        sizeStyle,
        rounded && styles.rounded,
        disabled && styles.disabled,
        outlined && styles.outlined,
        style,
        !!backgroundColor && { backgroundColor },
      ]}
      onPress={!disabled ? onPress : undefined}
      disabled={disabled}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={styles.content}>
        {showIcon && <Text style={[styles.icon, textSizeStyle]}>●</Text>}
        <Text
          style={[
            styles.text,
            textVariantStyle,
            textSizeStyle,
            bold && styles.boldText,
            disabled && styles.disabledText,
            !!textColor && { color: textColor },
          ]}
        >
          {label}
        </Text>
        {closable && (
          <TouchableOpacity
            onPress={onClose}
            disabled={disabled}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={[styles.closeButton, textSizeStyle]}>×</Text>
          </TouchableOpacity>
        )}
      </View>
    </TagWrapper>
  );
};

const styles = StyleSheet.create({
  tag: {
    alignSelf: "flex-start",
    borderRadius: 4,
    borderWidth: 0,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  text: {
    fontWeight: "400",
  },
  boldText: {
    fontWeight: "700",
  },
  icon: {
    marginRight: 2,
  },
  closeButton: {
    marginLeft: 2,
    fontWeight: "700",
  },
  rounded: {
    borderRadius: 16,
  },
  outlined: {
    borderWidth: 1,
    backgroundColor: "transparent",
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.7,
  },
});

// Size styles
const sizeStyles = StyleSheet.create({
  small: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  medium: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  large: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
});

const textSizeStyles = StyleSheet.create({
  small: {
    fontSize: 11,
  },
  medium: {
    fontSize: 13,
  },
  large: {
    fontSize: 15,
  },
});

// Filled variant styles
const filledVariantStyles = StyleSheet.create({
  default: {
    backgroundColor: "#e0e0e0",
  },
  primary: {
    backgroundColor: "#1ea7fd",
  },
  success: {
    backgroundColor: "#4caf50",
  },
  warning: {
    backgroundColor: "#ff9800",
  },
  error: {
    backgroundColor: "#f44336",
  },
  info: {
    backgroundColor: "#2196f3",
  },
});

const filledTextStyles = StyleSheet.create({
  default: {
    color: "#333333",
  },
  primary: {
    color: "#ffffff",
  },
  success: {
    color: "#ffffff",
  },
  warning: {
    color: "#ffffff",
  },
  error: {
    color: "#ffffff",
  },
  info: {
    color: "#ffffff",
  },
});

// Outlined variant styles
const outlinedVariantStyles = StyleSheet.create({
  default: {
    borderColor: "#e0e0e0",
  },
  primary: {
    borderColor: "#1ea7fd",
  },
  success: {
    borderColor: "#4caf50",
  },
  warning: {
    borderColor: "#ff9800",
  },
  error: {
    borderColor: "#f44336",
  },
  info: {
    borderColor: "#2196f3",
  },
});

const outlinedTextStyles = StyleSheet.create({
  default: {
    color: "#333333",
  },
  primary: {
    color: "#1ea7fd",
  },
  success: {
    color: "#4caf50",
  },
  warning: {
    color: "#ff9800",
  },
  error: {
    color: "#f44336",
  },
  info: {
    color: "#2196f3",
  },
});
