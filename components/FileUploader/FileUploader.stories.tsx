import type { Meta, StoryObj } from "@storybook/react-native";

import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import { fn } from "storybook/test";
import { FileUploader } from "./FileUploader";
import {
  SampleFileExplorerData,
  SampleThreeFiles,
} from "./SampleFileExplorerData";
const meta = {
  title: "FileUploader",
  component: FileUploader,
  args: {
    onSelect: fn(),
    onRemove: fn(),
  },
} satisfies Meta<typeof FileUploader>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DropzoneVariantLight: Story = {
  args: { variant: "dropzone" },
  decorators: [withLightTheme],
};

export const DropzoneVariantDark: Story = {
  args: {
    variant: "dropzone",
  },
  decorators: [withDarkTheme],
};

export const ButtonVariantLight: Story = {
  args: { variant: "button" },
  decorators: [withLightTheme],
};

export const ButtonVariantDark: Story = {
  args: {
    variant: "button",
  },
  decorators: [withDarkTheme],
};

export const ListVariantLight: Story = {
  args: { variant: "list" },
  decorators: [withLightTheme],
};

export const ListVariantDark: Story = {
  args: {
    variant: "list",
  },
  decorators: [withDarkTheme],
};

export const EmptyDropzoneLight: Story = {
  args: { variant: "dropzone", files: [] },
  decorators: [withLightTheme],
};

export const EmptyDropzoneDark: Story = {
  args: {
    variant: "dropzone",
    files: [],
  },
  decorators: [withDarkTheme],
};

export const EmptyButtonLight: Story = {
  args: { variant: "button", files: [] },
  decorators: [withLightTheme],
};

export const EmptyButtonDark: Story = {
  args: {
    variant: "button",
    files: [],
  },
  decorators: [withDarkTheme],
};

export const EmptyListLight: Story = {
  args: { variant: "list", files: [] },
  decorators: [withLightTheme],
};

export const EmptyListDark: Story = {
  args: {
    variant: "list",
    files: [],
  },
  decorators: [withDarkTheme],
};

export const DropzoneOneFileLight: Story = {
  args: {
    variant: "dropzone",
    files: [{ name: "image.jpg", size: 1024 * 512, type: "image/jpeg" }],
  },
  decorators: [withLightTheme],
};

export const DropzoneOneFileDark: Story = {
  args: {
    variant: "dropzone",
    files: [{ name: "image.jpg", size: 1024 * 512, type: "image/jpeg" }],
  },
  decorators: [withDarkTheme],
};

export const DropzoneThreeFilesLight: Story = {
  args: { variant: "dropzone", files: SampleThreeFiles },
  decorators: [withLightTheme],
};

export const DropzoneThreeFilesDark: Story = {
  args: {
    variant: "dropzone",
    files: SampleThreeFiles,
  },
  decorators: [withDarkTheme],
};

export const DropzoneManyFilesLight: Story = {
  args: { variant: "dropzone", files: SampleFileExplorerData },
  decorators: [withLightTheme],
};

export const DropzoneManyFilesDark: Story = {
  args: {
    variant: "dropzone",
    files: SampleFileExplorerData,
  },
  decorators: [withDarkTheme],
};

export const ButtonWithFilesLight: Story = {
  args: { variant: "button", files: SampleThreeFiles },
  decorators: [withLightTheme],
};

export const ButtonWithFilesDark: Story = {
  args: {
    variant: "button",
    files: SampleThreeFiles,
  },
  decorators: [withDarkTheme],
};

export const ListWithFilesLight: Story = {
  args: { variant: "list", files: SampleThreeFiles },
  decorators: [withLightTheme],
};

export const ListWithFilesDark: Story = {
  args: {
    variant: "list",
    files: SampleThreeFiles,
  },
  decorators: [withDarkTheme],
};

export const MaxThreeFilesEmptyLight: Story = {
  args: { maxFiles: 3, files: [] },
  decorators: [withLightTheme],
};

export const MaxThreeFilesEmptyDark: Story = {
  args: {
    maxFiles: 3,
    files: [],
  },
  decorators: [withDarkTheme],
};

export const MaxThreeFilesOneAddedLight: Story = {
  args: {
    maxFiles: 3,
    files: [{ name: "image.jpg", size: 1024 * 512, type: "image/jpeg" }],
  },
  decorators: [withLightTheme],
};

export const MaxThreeFilesOneAddedDark: Story = {
  args: {
    maxFiles: 3,
    files: [{ name: "image.jpg", size: 1024 * 512, type: "image/jpeg" }],
  },
  decorators: [withDarkTheme],
};

export const MaxReachedLight: Story = {
  args: { maxFiles: 3, files: SampleThreeFiles },
  decorators: [withLightTheme],
};

export const MaxReachedDark: Story = {
  args: {
    maxFiles: 3,
    files: SampleThreeFiles,
  },
  decorators: [withDarkTheme],
};

export const DisabledDropzoneLight: Story = {
  args: { variant: "dropzone", disabled: true },
  decorators: [withLightTheme],
};

export const DisabledDropzoneDark: Story = {
  args: {
    variant: "dropzone",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithFilesLight: Story = {
  args: {
    variant: "dropzone",
    disabled: true,
    files: [{ name: "image.jpg", size: 1024 * 512, type: "image/jpeg" }],
  },
  decorators: [withLightTheme],
};

export const DisabledWithFilesDark: Story = {
  args: {
    variant: "dropzone",
    disabled: true,
    files: [{ name: "image.jpg", size: 1024 * 512, type: "image/jpeg" }],
  },
  decorators: [withDarkTheme],
};

export const WithAcceptImagesLight: Story = {
  args: { accept: "image/*" },
  decorators: [withLightTheme],
};

export const WithAcceptImagesDark: Story = {
  args: {
    accept: "image/*",
  },
  decorators: [withDarkTheme],
};

export const WithMaxSizeLight: Story = {
  args: { maxSize: 1024 * 1024 * 5 },
  decorators: [withLightTheme],
};

export const WithMaxSizeDark: Story = {
  args: {
    maxSize: 1024 * 1024 * 5,
  },
  decorators: [withDarkTheme],
};

export const MultipleAllowedLight: Story = {
  args: { multiple: true },
  decorators: [withLightTheme],
};

export const MultipleAllowedDark: Story = {
  args: {
    multiple: true,
  },
  decorators: [withDarkTheme],
};

export const MultipleWithConstraintsLight: Story = {
  args: {
    multiple: true,
    accept: "image/*, application/pdf",
    maxFiles: 5,
    maxSize: 1024 * 1024 * 10,
  },
  decorators: [withLightTheme],
};

export const MultipleWithConstraintsDark: Story = {
  args: {
    multiple: true,
    accept: "image/*, application/pdf",
    maxFiles: 5,
    maxSize: 1024 * 1024 * 10,
  },
  decorators: [withDarkTheme],
};

export const FilesNoRemoveLight: Story = {
  args: { files: SampleThreeFiles, onRemove: fn() },
  decorators: [withLightTheme],
};

export const FilesNoRemoveDark: Story = {
  args: {
    files: SampleThreeFiles,
    onRemove: fn(),
  },
  decorators: [withDarkTheme],
};

export const ButtonMultipleWithMaxLight: Story = {
  args: {
    variant: "button",
    multiple: true,
    maxFiles: 5,
    files: [{ name: "image.jpg", size: 1024 * 512, type: "image/jpeg" }],
  },
  decorators: [withLightTheme],
};

export const ButtonMultipleWithMaxDark: Story = {
  args: {
    variant: "button",
    multiple: true,
    maxFiles: 5,
    files: [{ name: "image.jpg", size: 1024 * 512, type: "image/jpeg" }],
  },
  decorators: [withDarkTheme],
};

export const ListWithManyFilesLight: Story = {
  args: { variant: "list", files: SampleFileExplorerData, maxFiles: 10 },
  decorators: [withLightTheme],
};

export const ListWithManyFilesDark: Story = {
  args: {
    variant: "list",
    files: SampleFileExplorerData,
    maxFiles: 10,
  },
  decorators: [withDarkTheme],
};

export const DropzoneWithAcceptAndSizeLight: Story = {
  args: { variant: "dropzone", accept: "image/*", maxSize: 1024 * 1024 * 2 },
  decorators: [withLightTheme],
};

export const DropzoneWithAcceptAndSizeDark: Story = {
  args: {
    variant: "dropzone",
    accept: "image/*",
    maxSize: 1024 * 1024 * 2,
  },
  decorators: [withDarkTheme],
};

export const ButtonDisabledLight: Story = {
  args: { variant: "button", disabled: true },
  decorators: [withLightTheme],
};

export const ButtonDisabledDark: Story = {
  args: {
    variant: "button",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const ListDisabledWithFilesLight: Story = {
  args: {
    variant: "list",
    disabled: true,
    files: [{ name: "image.jpg", size: 1024 * 512, type: "image/jpeg" }],
  },
  decorators: [withLightTheme],
};

export const ListDisabledWithFilesDark: Story = {
  args: {
    variant: "list",
    disabled: true,
    files: [{ name: "image.jpg", size: 1024 * 512, type: "image/jpeg" }],
  },
  decorators: [withDarkTheme],
};

export const ButtonSingleAllowedLight: Story = {
  args: {
    variant: "button",
    multiple: false,
    accept: "image/*",
  },
  decorators: [withLightTheme],
};

export const ButtonSingleAllowedDark: Story = {
  args: {
    variant: "button",
    multiple: false,
    accept: "image/*",
  },
  decorators: [withDarkTheme],
};

export const ListEmptyLight: Story = {
  args: {
    variant: "list",
    files: [],
  },
  decorators: [withLightTheme],
};

export const ListEmptyDark: Story = {
  args: {
    variant: "list",
    files: [],
  },
  decorators: [withDarkTheme],
};

export const ListSingleAllowedLight: Story = {
  args: {
    variant: "list",
    multiple: false,
    maxFiles: 1,
    accept: ".pdf",
  },
  decorators: [withLightTheme],
};

export const ListSingleAllowedDark: Story = {
  args: {
    variant: "list",
    multiple: false,
    maxFiles: 1,
    accept: ".pdf",
  },
  decorators: [withDarkTheme],
};
