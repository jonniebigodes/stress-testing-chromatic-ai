import { FeaturedItem } from "./Home";
export const SampleFeaturedItems: FeaturedItem[] = [
  {
    id: "1",
    title: "Feature 1",
    description: "Description for feature 1.",
    badge: "1",
    badgeVariant: "primary",
  },
  {
    id: "2",
    title: "Feature 2",
    description: "Description for feature 2.",
    badge: "2",
    badgeVariant: "success",
  },
  {
    id: "3",
    title: "Feature 3",
    description: "Description for feature 3.",
    badge: "3",
    badgeVariant: "warning",
  },
  {
    id: "4",
    title: "Feature 4",
    description: "Description for feature 4.",
    badge: "4",
    badgeVariant: "error",
  },
  {
    id: "5",
    title: "Feature 5",
    description: "Description for feature 5.",
    badge: "5",
    badgeVariant: "info",
  },
  {
    id: "6",
    title: "Feature 6",
    description: "Description for feature 6.",
    badge: "6",
    badgeVariant: "primary",
  },
  {
    id: "7",
    title: "Feature 7",
    description: "Description for feature 7.",
    badge: "7",
    badgeVariant: "success",
  },
  {
    id: "8",
    title: "Feature 8",
    description: "Description for feature 8.",
    badge: "8",
    badgeVariant: "warning",
  },
  {
    id: "9",
    title: "Feature 9",
    description: "Description for feature 9.",
    badge: "9",
    badgeVariant: "error",
  },
  {
    id: "10",
    title: "Feature 10",
    description: "Description for feature 10.",
    badge: "10",
    badgeVariant: "info",
  },
  {
    id: "11",
    title: "Very Long Card Title That Goes On And On",
    description: "Short.",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "12",
    title: "Another Extremely Long Title For This Card",
    description: "Brief.",
    badge: "X",
    badgeVariant: "info",
  },
];

export const SampleFeaturedItemsLongCardTitles: FeaturedItem[] =
  SampleFeaturedItems.slice(10, 12);

export const SampleFeaturedItemsLastCard: FeaturedItem[] =
  SampleFeaturedItems.slice(-1);

export const SampleFeaturedItemsThreeCards: FeaturedItem[] =
  SampleFeaturedItems.slice(0, 3);

export const SampleFeaturedItemsFiveCards: FeaturedItem[] =
  SampleFeaturedItems.slice(0, 5);

export const SampleFeaturedItemsLongCardDescriptions: FeaturedItem[] = [
  {
    id: "1",
    title: "Card",
    description:
      "This is an extremely long description that goes into a lot of detail about what this feature does and why you might want to use it in your workflow.",
    badge: "Long",
    badgeVariant: "primary",
  },
  {
    id: "2",
    title: "Card",
    description: "Short.",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "3",
    title: "Card",
    description: "Brief.",
    badge: "X",
    badgeVariant: "info",
  },
  {
    id: "4",
    title: "Card",
    description:
      "This is a very long description that goes into a lot of detail about what this feature does and why you might want to use it in your workflow.",
    badge: "Long",
    badgeVariant: "primary",
  },
  {
    id: "5",
    title: "Card",
    description:
      "This is a very long description that goes into a lot of detail about what this feature does and why you might want to use it in your workflow.",
    badge: "Long",
    badgeVariant: "primary",
  },
  {
    id: "6",
    title: "Card",
    description:
      "This is a very long description that goes into a lot of detail about what this feature does and why you might want to use it in your workflow.",
    badge: "Long",
    badgeVariant: "primary",
  },
];
