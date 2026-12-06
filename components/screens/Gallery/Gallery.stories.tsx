import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Gallery, GalleryItem } from "./Gallery";

const sampleGalleryItems: GalleryItem[] = [
  {
    id: "0",
    title: "Media Item 1",
    type: "video",
    size: "1.3 MB",
    date: "Apr 2026",
    duration: "0:00",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "1",
    title: "Media Item 2",
    type: "image",
    size: "2.6 MB",
    date: "Apr 2026",
    badgeVariant: "primary",
  },
  {
    id: "2",
    title: "Media Item 3",
    type: "image",
    size: "3.9 MB",
    date: "Apr 2026",
    badgeVariant: "primary",
  },
  {
    id: "3",
    title: "Media Item 4",
    type: "video",
    size: "5.2 MB",
    date: "Apr 2026",
    duration: "1:03",
    badgeVariant: "primary",
  },
  {
    id: "4",
    title: "Media Item 5",
    type: "image",
    size: "6.5 MB",
    date: "Apr 2026",
    badgeVariant: "primary",
  },
  {
    id: "5",
    title: "Media Item 6",
    type: "image",
    size: "7.8 MB",
    date: "Apr 2026",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "6",
    title: "Media Item 7",
    type: "video",
    size: "9.1 MB",
    date: "Apr 2026",
    duration: "2:06",
    badgeVariant: "primary",
  },
  {
    id: "7",
    title: "Media Item 8",
    type: "image",
    size: "10.4 MB",
    date: "Apr 2026",
    badgeVariant: "primary",
  },
  {
    id: "8",
    title: "Media Item 9",
    type: "image",
    size: "11.7 MB",
    date: "Apr 2026",
    badgeVariant: "primary",
  },
  {
    id: "9",
    title: "Media Item 10",
    type: "video",
    size: "13.0 MB",
    date: "Apr 2026",
    duration: "3:09",
    badgeVariant: "primary",
  },
  {
    id: "10",
    title: "Media Item 11",
    type: "image",
    size: "14.3 MB",
    date: "Apr 2026",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "11",
    title: "Media Item 12",
    type: "image",
    size: "15.6 MB",
    date: "Apr 2026",
    badgeVariant: "primary",
  },
  {
    id: "12",
    title: "Media Item 13",
    type: "video",
    size: "16.9 MB",
    date: "Apr 2026",
    duration: "4:12",
    badgeVariant: "primary",
  },
  {
    id: "13",
    title: "Media Item 14",
    type: "image",
    size: "18.2 MB",
    date: "Apr 2026",
    badgeVariant: "primary",
  },
  {
    id: "14",
    title: "Media Item 15",
    type: "image",
    size: "19.5 MB",
    date: "Apr 2026",
    badgeVariant: "primary",
  },
  {
    id: "15",
    title: "Media Item 16",
    type: "video",
    size: "20.8 MB",
    date: "Apr 2026",
    duration: "5:15",
    badge: "New",
    badgeVariant: "primary",
  },
  {
    id: "16",
    title: "Media Item 17",
    type: "image",
    size: "22.1 MB",
    date: "Apr 2026",
    badgeVariant: "primary",
  },
  {
    id: "17",
    title: "Media Item 18",
    type: "image",
    size: "23.4 MB",
    date: "Apr 2026",
    badgeVariant: "primary",
  },
  {
    id: "18",
    title: "Featured",
    type: "image",
    size: "3.5 MB",
    date: "Apr 2026",
    badge: "Featured",
    badgeVariant: "success",
  },
  {
    id: "19",
    title: "Expiring Soon",
    type: "video",
    size: "15.0 MB",
    date: "Mar 2026",
    duration: "2:00",
    badge: "Expiring",
    badgeVariant: "warning",
  },
  {
    id: "20",
    title: "Flagged",
    type: "image",
    size: "1.8 MB",
    date: "Feb 2026",
    badge: "Review",
    badgeVariant: "error",
  },
  {
    id: "21",
    title:
      "Annual Company Conference Keynote Presentation Recording — Full Version",
    type: "video",
    size: "890.5 MB",
    date: "Apr 2026",
    duration: "1:24:30",
  },
  {
    id: "22",
    title: "Professional Product Photography Session — Final Edited Shots",
    type: "image",
    size: "42.1 MB",
    date: "Apr 2026",
    badge: "New",
    badgeVariant: "primary",
  },
];

const galleryItemsLastTwo = [
  sampleGalleryItems.find((i) => i.id === "21")!,
  sampleGalleryItems.find((i) => i.id === "22")!,
];

const sampleGalleryCategories = [
  { value: "all", label: "All", count: 23 },
  { value: "images", label: "Images", count: 10 },
  { value: "videos", label: "Videos", count: 10 },
  { value: "shared", label: "Shared", count: 0 },
  { value: "featured", label: "Featured", count: 1 },
  { value: "expiring", label: "Expiring", count: 1 },
  { value: "flagged", label: "Flagged", count: 1 },
];

const meta = {
  title: "Screens/Gallery",
  component: Gallery,
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    items: sampleGalleryItems,
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const LoadingLight: Story = {
  args: { isLoading: true },
  decorators: [withLightTheme],
};

export const LoadingDark: Story = {
  args: {
    isLoading: true,
  },
  decorators: [withDarkTheme],
};

export const EmptyLight: Story = {
  args: {
    items: [],
  },
  decorators: [withLightTheme],
};

export const EmptyDark: Story = {
  args: {
    items: [],
  },
  decorators: [withDarkTheme],
};

export const ForcedEmptyLight: Story = {
  args: { isEmpty: true },
  decorators: [withLightTheme],
};

export const ForcedEmptyDark: Story = {
  args: {
    isEmpty: true,
  },
  decorators: [withDarkTheme],
};

export const UploadingLight: Story = {
  args: { isUploading: true, uploadProgress: 45 },
  decorators: [withLightTheme],
};

export const UploadingDark: Story = {
  args: {
    isUploading: true,
    uploadProgress: 45,
  },
  decorators: [withDarkTheme],
};

export const UploadCompleteLight: Story = {
  args: { isUploading: false, uploadProgress: 100 },
  decorators: [withLightTheme],
};

export const UploadCompleteDark: Story = {
  args: {
    isUploading: false,
    uploadProgress: 100,
  },
  decorators: [withDarkTheme],
};

export const ErrorStateLight: Story = {
  args: {
    errorMessage:
      "Failed to load gallery. Please check your connection and try again.",
  },
  decorators: [withLightTheme],
};

export const ErrorStateDark: Story = {
  args: {
    errorMessage:
      "Failed to load gallery. Please check your connection and try again.",
  },
  decorators: [withDarkTheme],
};

export const UploadAt0Light: Story = {
  args: { isUploading: true, uploadProgress: 0 },
  decorators: [withLightTheme],
};

export const UploadAt0Dark: Story = {
  args: {
    isUploading: true,
    uploadProgress: 0,
  },
  decorators: [withDarkTheme],
};

export const UploadAt50Light: Story = {
  args: { isUploading: true, uploadProgress: 50 },
  decorators: [withLightTheme],
};

export const UploadAt50Dark: Story = {
  args: {
    isUploading: true,
    uploadProgress: 50,
  },
  decorators: [withDarkTheme],
};

export const UploadAt100Light: Story = {
  args: { isUploading: true, uploadProgress: 100 },
  decorators: [withLightTheme],
};

export const UploadAt100Dark: Story = {
  args: {
    isUploading: true,
    uploadProgress: 100,
  },
  decorators: [withDarkTheme],
};

export const UploadWithErrorLight: Story = {
  args: {
    isUploading: false,
    errorMessage: "Upload failed. File size exceeds the 50 MB limit.",
  },
  decorators: [withLightTheme],
};

export const UploadWithErrorDark: Story = {
  args: {
    isUploading: false,
    errorMessage: "Upload failed. File size exceeds the 50 MB limit.",
  },
  decorators: [withDarkTheme],
};

export const SingleItemLight: Story = {
  args: {
    items: sampleGalleryItems.slice(0, 1),
  },
  decorators: [withLightTheme],
};

export const SingleItemDark: Story = {
  args: {
    items: sampleGalleryItems.slice(0, 1),
  },
  decorators: [withDarkTheme],
};

export const TwoItemsLight: Story = {
  args: {
    items: sampleGalleryItems.slice(0, 2),
  },
  decorators: [withLightTheme],
};

export const TwoItemsDark: Story = {
  args: {
    items: sampleGalleryItems.slice(0, 2),
  },
  decorators: [withDarkTheme],
};

export const OddItemCountLight: Story = {
  args: {
    items: sampleGalleryItems.slice(0, 3),
  },
  decorators: [withLightTheme],
};

export const OddItemCountDark: Story = {
  args: {
    items: sampleGalleryItems.slice(0, 3),
  },
  decorators: [withDarkTheme],
};

export const ManyItemsLight: Story = {
  args: {
    items: sampleGalleryItems.slice(0, 15),
  },
  decorators: [withLightTheme],
};

export const ManyItemsDark: Story = {
  args: {
    items: sampleGalleryItems.slice(0, 15),
  },
  decorators: [withDarkTheme],
};

export const AllImagesLight: Story = {
  args: {
    items: sampleGalleryItems.filter((item) => item.type === "image"),
  },
  decorators: [withLightTheme],
};

export const AllImagesDark: Story = {
  args: {
    items: sampleGalleryItems.filter((item) => item.type === "image"),
  },
  decorators: [withDarkTheme],
};

export const AllVideosLight: Story = {
  args: {
    items: sampleGalleryItems.filter((item) => item.type === "video"),
  },
  decorators: [withLightTheme],
};

export const AllVideosDark: Story = {
  args: {
    items: sampleGalleryItems.filter((item) => item.type === "video"),
  },
  decorators: [withDarkTheme],
};

export const MixedMediaLight: Story = {
  decorators: [withLightTheme],
};

export const MixedMediaDark: Story = {
  decorators: [withDarkTheme],
};

export const VideoWithDurationLight: Story = {
  args: {
    items: sampleGalleryItems.filter(
      (item) => item.type === "video" && item.duration,
    ),
  },
  decorators: [withLightTheme],
};

export const VideoWithDurationDark: Story = {
  args: {
    items: sampleGalleryItems.filter(
      (item) => item.type === "video" && item.duration,
    ),
  },
  decorators: [withDarkTheme],
};

export const VideoNoDurationLight: Story = {
  args: {
    items: sampleGalleryItems.filter(
      (item) => item.type === "video" && !item.duration,
    ),
  },
  decorators: [withLightTheme],
};

export const VideoNoDurationDark: Story = {
  args: {
    items: sampleGalleryItems.filter(
      (item) => item.type === "video" && !item.duration,
    ),
  },
  decorators: [withDarkTheme],
};

export const AllCategoryLight: Story = {
  args: { activeCategory: "all" },
  decorators: [withLightTheme],
};

export const AllCategoryDark: Story = {
  args: {
    activeCategory: "all",
  },
  decorators: [withDarkTheme],
};

export const ImagesCategoryLight: Story = {
  args: { activeCategory: "images" },
  decorators: [withLightTheme],
};

export const ImagesCategoryDark: Story = {
  args: {
    activeCategory: "images",
  },
  decorators: [withDarkTheme],
};

export const VideosCategoryLight: Story = {
  args: { activeCategory: "videos" },
  decorators: [withLightTheme],
};

export const VideosCategoryDark: Story = {
  args: {
    activeCategory: "videos",
  },
  decorators: [withDarkTheme],
};

export const NoCategoriesLight: Story = {
  args: { categories: [] },
  decorators: [withLightTheme],
};

export const NoCategoriesDark: Story = {
  args: {
    categories: [],
  },
  decorators: [withDarkTheme],
};

export const ManyCategoriesLight: Story = {
  args: {
    categories: sampleGalleryCategories,
  },
  decorators: [withLightTheme],
};

export const ManyCategoriesDark: Story = {
  args: {
    categories: sampleGalleryCategories,
  },
  decorators: [withDarkTheme],
};

export const NewBadgeItemsLight: Story = {
  args: {
    items: sampleGalleryItems.filter((item) => item.badge === "New"),
  },
  decorators: [withLightTheme],
};

export const NewBadgeItemsDark: Story = {
  args: {
    items: sampleGalleryItems.filter((item) => item.badge === "New"),
  },
  decorators: [withDarkTheme],
};

export const NoBadgeItemsLight: Story = {
  args: {
    items: sampleGalleryItems.filter((item) => !item.badge),
  },
  decorators: [withLightTheme],
};

export const NoBadgeItemsDark: Story = {
  args: {
    items: sampleGalleryItems.filter((item) => !item.badge),
  },
  decorators: [withDarkTheme],
};

export const MixedBadgeVariantsLight: Story = {
  args: {
    items: sampleGalleryItems.filter((item) => item.badgeVariant !== "primary"),
  },
  decorators: [withLightTheme],
};

export const MixedBadgeVariantsDark: Story = {
  args: {
    items: sampleGalleryItems.filter((item) => item.badgeVariant !== "primary"),
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Gallery />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Gallery />
    </View>
  ),
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Gallery />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
};

export const LongItemTitleLight: Story = {
  args: {
    items: galleryItemsLastTwo,
  },
  decorators: [withLightTheme],
};

export const LongItemTitleDark: Story = {
  args: {
    items: galleryItemsLastTwo,
  },
  decorators: [withDarkTheme],
};

export const VeryLargeFileSizeLight: Story = {
  args: {
    items: galleryItemsLastTwo,
  },
  decorators: [withLightTheme],
};

export const VeryLargeFileSizeDark: Story = {
  args: {
    items: galleryItemsLastTwo,
  },
  decorators: [withDarkTheme],
};

export const AllItemsWithAllMetaLight: Story = {
  args: {
    items: sampleGalleryItems.slice(0, 2),
  },
  decorators: [withLightTheme],
};

export const AllItemsWithAllMetaDark: Story = {
  args: {
    items: sampleGalleryItems.slice(0, 2),
  },
  decorators: [withDarkTheme],
};
