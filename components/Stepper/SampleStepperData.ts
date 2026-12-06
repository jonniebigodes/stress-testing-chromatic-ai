import type { StepItem } from "./Stepper";
export const SampleSteps: StepItem[] = [
  { id: "1", label: "Step 1" },
  { id: "2", label: "Step 2" },
  { id: "3", label: "Step 3" },
  { id: "4", label: "Step 4" },
  { id: "5", label: "Step 5" },
  { id: "6", label: "Step 6" },
  { id: "7", label: "Step 7" },
  { id: "8", label: "Step 8" },
  { id: "9", label: "Step 9" },
  { id: "10", label: "Step 10" },
  { id: "11", label: "Step 11" },
  { id: "12", label: "Step 12" },
  { id: "13", label: "Step 13" },
  { id: "14", label: "Step 14" },
  { id: "15", label: "Step 15" },
  { id: "16", label: "Step 16" },
  { id: "17", label: "Step 17" },
  { id: "18", label: "Step 18" },
  { id: "19", label: "Step 19" },
  { id: "20", label: "Step 20" },
  { id: "21", label: "Step 21", error: true },
  { id: "22", label: "Step 22", disabled: true },
  { id: "23", label: "Step 23", description: "Step 23 description" },
  {
    id: "24",
    label: "Step 24",
    description: "Step 24 description",
    error: true,
  },
  {
    id: "25",
    label: "Step 25",
    description: "Step 25 description",
    error: true,
  },
  {
    id: "26",
    label: "Step 26",
    description: "Step 26 description",
    error: true,
  },
  { id: "27", label: "Step 27", description: "Step 27 description" },
  { id: "28", label: "Step 28", description: "Step 28 description" },
  {
    id: "29",
    label: "Step 29",
    description: "Step 29 description",
    disabled: true,
  },
  {
    id: "30",
    label: "Step 30",
    description: "Step 30 description",
    disabled: true,
  },
  {
    id: "31",
    label: "Step 31",
    description: "Step 31 description",
    disabled: true,
  },
  { id: "32", label: "Step 32", description: "Step 32 description" },
  {
    id: "33",
    label: "Step 33",
    description: "Step 33 description",
    disabled: true,
  },
  { id: "34", label: "Step 34", description: "Step 34 description" },
  {
    id: "35",
    label: "Step 35",
    description: "Step 35 description",
    disabled: true,
  },
  { id: "36", label: "Step 36", description: "Step 36 description" },
  {
    id: "37",
    label: "Step 37",
    description: "Step 37 description",
    disabled: true,
  },
  { id: "38", label: "Step 38", description: "Step 38 description" },
];

export const sampleStepsTwo = SampleSteps.slice(0, 2);
export const sampleStepsThree = SampleSteps.slice(0, 3);
export const sampleStepsFive = SampleSteps.slice(0, 5);
export const sampleStepsEight = SampleSteps.slice(0, 8);

export const SampleCheckoutSteps: StepItem[] = [
  { id: "cart", label: "Cart", description: "Review items" },
  { id: "shipping", label: "Shipping", description: "Delivery details" },
  {
    id: "payment",
    label: "Payment",
    description: "Payment info",
    disabled: true,
  },
  {
    id: "confirm",
    label: "Confirm",
    description: "Review & submit",
    disabled: true,
  },
];

export const SampleRegistrationSteps: StepItem[] = [
  {
    id: "account",
    label: "Account Information",
    description: "Create credentials",
  },
  { id: "profile", label: "Profile Settings", description: "Personal info" },
  {
    id: "prefs",
    label: "Preferences and Settings",
    description: "Customize experience",
  },
  {
    id: "security",
    label: "Security Settings",
    description: "Set up security",
  },
  { id: "done", label: "Complete Registration", description: "All set!" },
];

export const SampleOnboardingSteps: StepItem[] = [
  { id: "welcome", label: "Welcome", description: "Introduction to the app" },
  { id: "profile", label: "Profile", description: "Set up your profile" },
  { id: "perms", label: "Permissions", description: "Grant access" },
  { id: "notifs", label: "Notifications", description: "Configure alerts" },
  { id: "finish", label: "Finish", description: "You're all set" },
];
