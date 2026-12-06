import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface StepItem {
  /** Unique identifier for the step */
  id: string;
  /** Label to display */
  label: string;
  /** Optional description text */
  description?: string;
  /** Whether this step is in an error state */
  error?: boolean;
  /** Whether this step is disabled */
  disabled?: boolean;
}

export interface StepperProps {
  /** Array of step items */
  steps: StepItem[];
  /** Currently active step index (0-based) */
  activeStep?: number;
  /** Visual variant */
  variant?: "default" | "outlined" | "filled";
  /** Orientation of the stepper */
  orientation?: "horizontal" | "vertical";
  /** Size of step indicators */
  size?: "small" | "medium" | "large";
  /** Whether to show step labels */
  showLabels?: boolean;
  /** Whether to show connectors between steps */
  showConnectors?: boolean;
  /** Callback when a step is pressed */
  onChange?: (index: number) => void;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

type StepState = "completed" | "active" | "error" | "disabled" | "pending";

const CIRCLE_SIZES: Record<NonNullable<StepperProps["size"]>, number> = {
  small: 24,
  medium: 32,
  large: 40,
};

const FONT_SIZES: Record<NonNullable<StepperProps["size"]>, number> = {
  small: 10,
  medium: 12,
  large: 14,
};

const LABEL_FONT_SIZES: Record<NonNullable<StepperProps["size"]>, number> = {
  small: 11,
  medium: 13,
  large: 15,
};

const DESC_FONT_SIZES: Record<NonNullable<StepperProps["size"]>, number> = {
  small: 10,
  medium: 11,
  large: 12,
};

function resolveStepState(
  index: number,
  activeStep: number,
  step: StepItem
): StepState {
  if (step.disabled) return "disabled";
  if (step.error) return "error";
  if (index < activeStep) return "completed";
  if (index === activeStep) return "active";
  return "pending";
}

function getCircleBackground(
  state: StepState,
  variant: NonNullable<StepperProps["variant"]>
): string {
  const maps: Record<
    NonNullable<StepperProps["variant"]>,
    Record<StepState, string>
  > = {
    default: {
      completed: "#34C759",
      active: "#007AFF",
      error: "#FF3B30",
      disabled: "#C7C7CC",
      pending: "#E5E5EA",
    },
    outlined: {
      completed: "#34C759",
      active: "transparent",
      error: "transparent",
      disabled: "transparent",
      pending: "transparent",
    },
    filled: {
      completed: "#34C759",
      active: "#007AFF",
      error: "#FF3B30",
      disabled: "#C7C7CC",
      pending: "#EBF4FF",
    },
  };
  return maps[variant][state];
}

function getCircleBorderColor(
  state: StepState,
  variant: NonNullable<StepperProps["variant"]>
): string {
  if (variant !== "outlined") return "transparent";
  const map: Record<StepState, string> = {
    completed: "#34C759",
    active: "#007AFF",
    error: "#FF3B30",
    disabled: "#C7C7CC",
    pending: "#C7C7CC",
  };
  return map[state];
}

function getCircleTextColor(
  state: StepState,
  variant: NonNullable<StepperProps["variant"]>
): string {
  if (variant === "outlined") {
    const map: Record<StepState, string> = {
      completed: "#FFFFFF",
      active: "#007AFF",
      error: "#FF3B30",
      disabled: "#C7C7CC",
      pending: "#8E8E93",
    };
    return map[state];
  }
  if (variant === "filled") {
    return state === "pending" ? "#007AFF" : "#FFFFFF";
  }
  return state === "pending" ? "#8E8E93" : "#FFFFFF";
}

function getLabelColor(state: StepState): string {
  const map: Record<StepState, string> = {
    completed: "#34C759",
    active: "#007AFF",
    error: "#FF3B30",
    disabled: "#C7C7CC",
    pending: "#8E8E93",
  };
  return map[state];
}

function getConnectorColor(fromIndex: number, activeStep: number): string {
  return fromIndex < activeStep ? "#34C759" : "#E5E5EA";
}

function getCircleLabel(state: StepState, index: number): string {
  if (state === "completed") return "\u2713";
  if (state === "error") return "!";
  return String(index + 1);
}

/** Stepper component for multi-step progress indication */
export const Stepper = ({
  steps,
  activeStep = 0,
  variant = "default",
  orientation = "horizontal",
  size = "medium",
  showLabels = true,
  showConnectors = true,
  onChange,
  style,
}: StepperProps) => {
  const circleSize = CIRCLE_SIZES[size];
  const fontSize = FONT_SIZES[size];
  const labelFontSize = LABEL_FONT_SIZES[size];
  const descFontSize = DESC_FONT_SIZES[size];
  const borderWidth = variant === "outlined" ? 2 : 0;

  if (orientation === "vertical") {
    return (
      <View style={style}>
        {steps.map((step, index) => {
          const state = resolveStepState(index, activeStep, step);
          const bgColor = getCircleBackground(state, variant);
          const borderColor = getCircleBorderColor(state, variant);
          const textColor = getCircleTextColor(state, variant);
          const labelColor = getLabelColor(state);
          const isLast = index === steps.length - 1;
          const connectorColor = getConnectorColor(index, activeStep);

          return (
            <View key={step.id}>
              <View style={styles.verticalStepRow}>
                <View style={[styles.circleWrapper, { width: circleSize }]}>
                  <Pressable
                    onPress={() => onChange?.(index)}
                    disabled={step.disabled}
                    style={[
                      styles.circle,
                      {
                        width: circleSize,
                        height: circleSize,
                        borderRadius: circleSize / 2,
                        backgroundColor: bgColor,
                        borderColor,
                        borderWidth,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        fontSize,
                        color: textColor,
                        fontWeight: "600",
                      }}
                    >
                      {getCircleLabel(state, index)}
                    </Text>
                  </Pressable>
                </View>
                {showLabels && (
                  <View style={styles.verticalLabelWrapper}>
                    <Text
                      style={[
                        styles.stepLabel,
                        {
                          fontSize: labelFontSize,
                          color: labelColor,
                          textAlign: "left",
                        },
                      ]}
                    >
                      {step.label}
                    </Text>
                    {step.description != null && (
                      <Text
                        style={[
                          styles.stepDescription,
                          { fontSize: descFontSize },
                        ]}
                      >
                        {step.description}
                      </Text>
                    )}
                  </View>
                )}
              </View>
              {!isLast && showConnectors && (
                <View style={[styles.circleWrapper, { width: circleSize }]}>
                  <View
                    style={{
                      width: 2,
                      height: 20,
                      backgroundColor: connectorColor,
                    }}
                  />
                </View>
              )}
            </View>
          );
        })}
      </View>
    );
  }

  return (
    <View style={style}>
      <View style={styles.horizontalCirclesRow}>
        {steps.map((step, index) => {
          const state = resolveStepState(index, activeStep, step);
          const bgColor = getCircleBackground(state, variant);
          const borderColor = getCircleBorderColor(state, variant);
          const textColor = getCircleTextColor(state, variant);
          const isFirst = index === 0;
          const isLast = index === steps.length - 1;

          const leftColor = isFirst
            ? "transparent"
            : getConnectorColor(index - 1, activeStep);
          const rightColor = isLast
            ? "transparent"
            : getConnectorColor(index, activeStep);

          return (
            <View key={step.id} style={styles.horizontalStepCell}>
              <View style={styles.horizontalCircleRow}>
                <View
                  style={{
                    flex: 1,
                    height: 2,
                    backgroundColor: showConnectors ? leftColor : "transparent",
                  }}
                />
                <Pressable
                  onPress={() => onChange?.(index)}
                  disabled={step.disabled}
                  style={[
                    styles.circle,
                    {
                      width: circleSize,
                      height: circleSize,
                      borderRadius: circleSize / 2,
                      backgroundColor: bgColor,
                      borderColor,
                      borderWidth,
                    },
                  ]}
                >
                  <Text
                    style={{
                      fontSize,
                      color: textColor,
                      fontWeight: "600",
                    }}
                  >
                    {getCircleLabel(state, index)}
                  </Text>
                </Pressable>
                <View
                  style={{
                    flex: 1,
                    height: 2,
                    backgroundColor: showConnectors
                      ? rightColor
                      : "transparent",
                  }}
                />
              </View>
            </View>
          );
        })}
      </View>
      {showLabels && (
        <View style={styles.labelsRow}>
          {steps.map((step, index) => {
            const state = resolveStepState(index, activeStep, step);
            const labelColor = getLabelColor(state);
            return (
              <View key={step.id} style={styles.horizontalLabelCell}>
                <Text
                  style={[
                    styles.stepLabel,
                    {
                      fontSize: labelFontSize,
                      color: labelColor,
                      textAlign: "center",
                    },
                  ]}
                  numberOfLines={2}
                >
                  {step.label}
                </Text>
                {step.description != null && (
                  <Text
                    style={[
                      styles.stepDescription,
                      { fontSize: descFontSize, textAlign: "center" },
                    ]}
                    numberOfLines={1}
                  >
                    {step.description}
                  </Text>
                )}
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  horizontalCirclesRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  horizontalStepCell: {
    flex: 1,
    alignItems: "center",
  },
  horizontalCircleRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  labelsRow: {
    flexDirection: "row",
    marginTop: 8,
  },
  horizontalLabelCell: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 4,
  },
  verticalStepRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  circleWrapper: {
    alignItems: "center",
  },
  verticalLabelWrapper: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  circle: {
    alignItems: "center",
    justifyContent: "center",
  },
  stepLabel: {
    fontWeight: "500",
  },
  stepDescription: {
    color: "#8E8E93",
    marginTop: 2,
  },
});
