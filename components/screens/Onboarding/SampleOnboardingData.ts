export const SampleOnboardingData = [
  {
    id: "1",
    title: "Step One",
    description: "First step of the journey.",
    illustration: "1️⃣",
  },
  {
    id: "2",
    title: "Step Two",
    description: "Second step of the journey.",
    illustration: "2️⃣",
  },
  {
    id: "3",
    title: "Step Three",
    description: "Third step of the journey.",
    illustration: "3️⃣",
  },
  {
    id: "4",
    title: "Step Four",
    description: "Fourth step of the journey.",
    illustration: "4️⃣",
  },
  {
    id: "5",
    title: "Step Five",
    description: "Final step of the journey.",
    illustration: "5️⃣",
  },
  {
    id: "6",
    title: "Step Six",
    description: "Sixth step of the journey.",
    illustration: "6️⃣",
  },
  {
    id: "7",
    title: "Step Seven",
    description: "Seventh step of the journey.",
    illustration: "7️⃣",
  },
  {
    id: "8",
    title: "Step Eight",
    description: "Eighth step of the journey.",
    illustration: "8️⃣",
  },
  {
    id: "9",
    title: "Step Nine",
    description: "Ninth step of the journey.",
    illustration: "9️⃣",
  },
  {
    id: "10",
    title: "Step Ten",
    description: "Tenth step of the journey.",
    illustration: "0️⃣",
  },
  {
    id: "11",
    title:
      "This is a very long title that will wrap to multiple lines and will not break the layout",
    description:
      "This is a very long description that will wrap to multiple lines and will not break the layout",
    illustration: "🤝",
  },
  {
    id: "12",
    title: "Step Eleven",
    description:
      "Work together with your team in real time, share files, manage tasks, and communicate seamlessly across all your devices and locations.",
    illustration: "🤝",
  },
];

/** Single step with a long wrapping title (id "11") — for LongTitle stories. */
export const onboardingStepLongTitle = SampleOnboardingData.find((s) => s.id === "11")!;

/** Single step with a long description, normal title (id "12") — for LongDescription stories. */
export const onboardingStepLongDescription = SampleOnboardingData.find((s) => s.id === "12")!;
