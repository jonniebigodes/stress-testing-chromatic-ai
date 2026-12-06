import { StyleSheet, Text, View } from "react-native";
import { Button } from "../../Button/Button";
import { ProgressBar } from "../../ProgressBar/ProgressBar";

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  illustration: string;
}

export interface OnboardingProps {
  steps?: OnboardingStep[];
  currentStep?: number;
  canSkip?: boolean;
  isLastStep?: boolean;
  onNext?: () => void;
  onBack?: () => void;
  onSkip?: () => void;
  onFinish?: () => void;
}

const DEFAULT_STEPS: OnboardingStep[] = [
  {
    id: "1",
    title: "Welcome to Acme",
    description: "The all-in-one platform for your team.",
    illustration: "👋",
  },
  {
    id: "2",
    title: "Stay Organised",
    description: "Keep track of everything in one place.",
    illustration: "📋",
  },
  {
    id: "3",
    title: "Work Together",
    description: "Collaborate with your team in real time.",
    illustration: "🤝",
  },
];

export const Onboarding = ({
  steps,
  currentStep = 0,
  canSkip = false,
  isLastStep = false,
  onNext,
  onBack,
  onSkip,
  onFinish,
}: OnboardingProps) => {
  const allSteps = steps ?? DEFAULT_STEPS;
  const step = allSteps[currentStep] ?? allSteps[0];
  const progress =
    allSteps.length > 1 ? (currentStep / (allSteps.length - 1)) * 100 : 100;

  return (
    <View style={styles.root}>
      {canSkip ? (
        <View style={styles.skipRow}>
          <Button secondary size="small" label="Skip" onPress={onSkip} />
        </View>
      ) : (
        <View style={styles.skipPlaceholder} />
      )}

      <View style={styles.illustrationArea}>
        <View style={styles.illustrationCircle}>
          <Text style={styles.illustrationEmoji}>{step.illustration}</Text>
        </View>
      </View>

      <Text style={styles.title}>{step.title}</Text>
      {step.description ? (
        <Text style={styles.description}>{step.description}</Text>
      ) : null}

      <View style={styles.dotsRow}>
        {allSteps.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === currentStep ? styles.dotActive : styles.dotInactive,
            ]}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <ProgressBar
          value={progress}
          variant="primary"
          size="small"
          style={styles.progress}
        />
        <View style={styles.navRow}>
          {currentStep > 0 ? (
            <Button secondary label="Back" onPress={onBack} />
          ) : null}
          <Button
            primary
            label={isLastStep ? "Get Started" : "Next"}
            onPress={isLastStep ? onFinish : onNext}
            style={styles.nextButton}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  skipRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  skipPlaceholder: {
    height: 52,
  },
  illustrationArea: {
    width: "100%",
    paddingVertical: 40,
    alignItems: "center",
  },
  illustrationCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
  },
  illustrationEmoji: {
    fontSize: 72,
  },
  title: {
    textAlign: "center",
    fontSize: 28,
    fontWeight: "900",
    color: "#000000",
    paddingHorizontal: 32,
    marginTop: 24,
  },
  description: {
    textAlign: "center",
    fontSize: 16,
    color: "#8E8E93",
    paddingHorizontal: 32,
    marginTop: 12,
    lineHeight: 24,
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginTop: 32,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    width: 24,
    backgroundColor: "#007AFF",
  },
  dotInactive: {
    width: 8,
    backgroundColor: "#E5E5EA",
  },
  footer: {
    marginTop: "auto",
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 16,
  },
  progress: {
    width: "100%",
  },
  navRow: {
    flexDirection: "row",
    gap: 12,
  },
  nextButton: {
    flex: 1,
  },
});
