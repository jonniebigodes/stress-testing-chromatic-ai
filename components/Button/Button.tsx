import type { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useTheme } from "@/hooks/use-theme";

export interface ButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** Force the secondary button appearance */
  secondary?: boolean;
  /** What background color to use */
  backgroundColor?: string;
  /** How large should the button be? */
  size?: "small" | "medium" | "large";
  /** Button contents */
  label: string;
  /** Optional click handler */
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

/** Primary UI component for user interaction */
export const Button = ({
  primary = false,
  secondary = false,
  size = "medium",
  backgroundColor,
  label,
  style,
  onPress,
}: ButtonProps) => {
  const theme = useTheme();
  const isPrimary = primary && !secondary;
  const sizeStyle = styles[size];
  const textSizeStyle = textSizeStyles[size];

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.6}
      onPress={onPress}
    >
      <View
        style={[
          styles.button,
          sizeStyle,
          {
            backgroundColor: backgroundColor
              ? backgroundColor
              : isPrimary
                ? theme.buttonPrimaryBackground
                : theme.buttonSecondaryBackground,
            borderColor: isPrimary ? "transparent" : theme.buttonSecondaryBorder,
            borderWidth: isPrimary ? 0 : 1,
          },
          style,
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            textSizeStyle,
            {
              color: isPrimary ? theme.buttonPrimaryText : theme.buttonSecondaryText,
            },
          ]}
        >
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderWidth: 0,
    borderRadius: 48,
  },
  buttonText: {
    fontWeight: "700",
    flexShrink: 1,
    lineHeight: 20,
  },
  small: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  smallText: {
    fontSize: 12,
  },
  medium: {
    paddingVertical: 11,
    paddingHorizontal: 20,
  },
  mediumText: {
    fontSize: 14,
  },
  large: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  largeText: {
    fontSize: 16,
  },
});

const textSizeStyles = {
  small: styles.smallText,
  medium: styles.mediumText,
  large: styles.largeText,
};
