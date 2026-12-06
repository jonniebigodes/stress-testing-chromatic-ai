import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { Button, Pressable, Text, View } from "react-native";
import { fn } from "storybook/test";
import type { ModalProps } from "./Modal";
import { Modal } from "./Modal";

const meta = {
  title: "Modal",
  component: Modal,
  args: {
    // Required props — overridden by ModalDemo's internal state
    visible: false,
    onClose: fn(),
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Helper ───────────────────────────────────────────────────────────────────
// Every story uses ModalDemo so the modal can be opened and dismissed without
// the native RN Modal blocking Storybook navigation.

type ModalDemoProps = Omit<ModalProps, "visible" | "onClose"> & {
  triggerLabel?: string;
};

const ModalDemo = ({
  triggerLabel = "Open Modal",
  children,
  ...modalProps
}: ModalDemoProps) => {
  const [visible, setVisible] = useState(false);
  return (
    <View style={{ flex: 1 }}>
      <Pressable
        style={{
          paddingVertical: 10,
          paddingHorizontal: 20,
          backgroundColor: "#007AFF",
          borderRadius: 8,
          alignSelf: "flex-start",
        }}
        onPress={() => setVisible(true)}
      >
        <Text style={{ color: "white", fontWeight: "600" }}>
          {triggerLabel}
        </Text>
      </Pressable>

      <Modal
        {...modalProps}
        visible={visible}
        onClose={() => setVisible(false)}
      >
        {children}
      </Modal>
    </View>
  );
};

// Theme variants
export const CenterSmallLight: Story = {
  args: {
    position: "center",
    size: "small",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Small centered modal</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const CenterSmallDark: Story = {
  args: {
    position: "center",
    size: "small",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Small centered modal</Text>
    </ModalDemo>
  ),
};

export const CenterMediumLight: Story = {
  args: {
    position: "center",
    size: "medium",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Medium centered modal</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const CenterMediumDark: Story = {
  args: {
    position: "center",
    size: "medium",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Medium centered modal</Text>
    </ModalDemo>
  ),
};

export const CenterLargeLight: Story = {
  args: {
    position: "center",
    size: "large",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Large centered modal</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const CenterLargeDark: Story = {
  args: {
    position: "center",
    size: "large",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Large centered modal</Text>
    </ModalDemo>
  ),
};

export const FullscreenLight: Story = {
  args: {
    size: "fullscreen",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ flex: 1, padding: 20 }}>
        <Text>Fullscreen modal content</Text>
      </View>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const FullscreenDark: Story = {
  args: {
    size: "fullscreen",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ flex: 1, padding: 20 }}>
        <Text>Fullscreen modal content</Text>
      </View>
    </ModalDemo>
  ),
};

export const TopPositionLight: Story = {
  args: {
    position: "top",
    size: "medium",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Top positioned modal</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const TopPositionDark: Story = {
  args: {
    position: "top",
    size: "medium",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Top positioned modal</Text>
    </ModalDemo>
  ),
};

export const BottomDrawerLight: Story = {
  args: {
    position: "bottom",
    size: "medium",
    variant: "drawer",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Bottom drawer modal</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const BottomDrawerDark: Story = {
  args: {
    position: "bottom",
    size: "medium",
    variant: "drawer",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Bottom drawer modal</Text>
    </ModalDemo>
  ),
};

export const DefaultVariantLight: Story = {
  args: {
    variant: "default",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Default variant</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    variant: "default",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Default variant</Text>
    </ModalDemo>
  ),
};

export const DrawerVariantLight: Story = {
  args: {
    position: "bottom",
    variant: "drawer",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Drawer variant</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const DrawerVariantDark: Story = {
  args: {
    position: "bottom",
    variant: "drawer",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Drawer variant</Text>
    </ModalDemo>
  ),
};

export const PopupVariantLight: Story = {
  args: {
    variant: "popup",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Popup variant</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const PopupVariantDark: Story = {
  args: {
    variant: "popup",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Popup variant</Text>
    </ModalDemo>
  ),
};

export const WithBackdropLight: Story = {
  args: {
    backdrop: true,
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Modal with backdrop</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const WithBackdropDark: Story = {
  args: {
    backdrop: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Modal with backdrop</Text>
    </ModalDemo>
  ),
};

export const WithoutBackdropLight: Story = {
  args: {
    backdrop: false,
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Modal without backdrop — use ✕ to close</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const WithoutBackdropDark: Story = {
  args: {
    backdrop: false,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Modal without backdrop — use ✕ to close</Text>
    </ModalDemo>
  ),
};

export const CloseOnBackdropLight: Story = {
  args: {
    closeOnBackdrop: true,
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Tap the backdrop or ✕ to close</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const CloseOnBackdropDark: Story = {
  args: {
    closeOnBackdrop: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Tap the backdrop or ✕ to close</Text>
    </ModalDemo>
  ),
};

export const NoCloseOnBackdropLight: Story = {
  args: {
    closeOnBackdrop: false,
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Backdrop tap disabled — use ✕ to close</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const NoCloseOnBackdropDark: Story = {
  args: {
    closeOnBackdrop: false,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Backdrop tap disabled — use ✕ to close</Text>
    </ModalDemo>
  ),
};

export const WithCloseButtonLight: Story = {
  args: {
    showCloseButton: true,
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Modal with ✕ close button</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const WithCloseButtonDark: Story = {
  args: {
    showCloseButton: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Modal with ✕ close button</Text>
    </ModalDemo>
  ),
};

export const WithoutCloseButtonLight: Story = {
  args: {
    showCloseButton: false,
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>No close button — tap backdrop to dismiss</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const WithoutCloseButtonDark: Story = {
  args: {
    showCloseButton: false,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>No close button — tap backdrop to dismiss</Text>
    </ModalDemo>
  ),
};

export const WithRichContentLight: Story = {
  args: {
    size: "medium",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ gap: 16, paddingTop: 8 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Modal Title</Text>
        <Text>
          This is a modal with rich content including multiple elements.
        </Text>
        <View style={{ gap: 8 }}>
          <Text>• Point 1</Text>
          <Text>• Point 2</Text>
          <Text>• Point 3</Text>
        </View>
      </View>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const WithRichContentDark: Story = {
  args: {
    size: "medium",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ gap: 16, paddingTop: 8 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Modal Title</Text>
        <Text>
          This is a modal with rich content including multiple elements.
        </Text>
        <View style={{ gap: 8 }}>
          <Text>• Point 1</Text>
          <Text>• Point 2</Text>
          <Text>• Point 3</Text>
        </View>
      </View>
    </ModalDemo>
  ),
};

export const WithButtonsLight: Story = {
  render: () => {
    const ConfirmModal = () => {
      const [visible, setVisible] = useState(false);
      return (
        <View style={{ flex: 1 }}>
          <Pressable
            style={{
              paddingVertical: 10,
              paddingHorizontal: 20,
              backgroundColor: "#007AFF",
              borderRadius: 8,
              alignSelf: "flex-start",
            }}
            onPress={() => setVisible(true)}
          >
            <Text style={{ color: "white", fontWeight: "600" }}>
              Open Modal
            </Text>
          </Pressable>
          <Modal
            visible={visible}
            size="medium"
            onClose={() => setVisible(false)}
          >
            <View style={{ gap: 16, paddingTop: 8 }}>
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                Confirm Action
              </Text>
              <Text>Are you sure you want to proceed?</Text>
              <View
                style={{
                  flexDirection: "row",
                  gap: 12,
                  justifyContent: "flex-end",
                }}
              >
                <Button title="Cancel" onPress={() => setVisible(false)} />
                <Button title="Confirm" onPress={() => setVisible(false)} />
              </View>
            </View>
          </Modal>
        </View>
      );
    };
    return <ConfirmModal />;
  },
  decorators: [withLightTheme],
};

export const WithButtonsDark: Story = {
  decorators: [withDarkTheme],
  render: () => {
    const ConfirmModal = () => {
      const [visible, setVisible] = useState(false);
      return (
        <View style={{ flex: 1 }}>
          <Pressable
            style={{
              paddingVertical: 10,
              paddingHorizontal: 20,
              backgroundColor: "#007AFF",
              borderRadius: 8,
              alignSelf: "flex-start",
            }}
            onPress={() => setVisible(true)}
          >
            <Text style={{ color: "white", fontWeight: "600" }}>
              Open Modal
            </Text>
          </Pressable>
          <Modal
            visible={visible}
            size="medium"
            onClose={() => setVisible(false)}
          >
            <View style={{ gap: 16, paddingTop: 8 }}>
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                Confirm Action
              </Text>
              <Text>Are you sure you want to proceed?</Text>
              <View
                style={{
                  flexDirection: "row",
                  gap: 12,
                  justifyContent: "flex-end",
                }}
              >
                <Button title="Cancel" onPress={() => setVisible(false)} />
                <Button title="Confirm" onPress={() => setVisible(false)} />
              </View>
            </View>
          </Modal>
        </View>
      );
    };
    return <ConfirmModal />;
  },
};

export const SmallPopupLight: Story = {
  args: {
    size: "small",
    variant: "popup",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ gap: 12, paddingTop: 8 }}>
        <Text style={{ fontWeight: "bold" }}>Alert</Text>
        <Text>This is a small popup message.</Text>
      </View>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const SmallPopupDark: Story = {
  args: {
    size: "small",
    variant: "popup",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ gap: 12, paddingTop: 8 }}>
        <Text style={{ fontWeight: "bold" }}>Alert</Text>
        <Text>This is a small popup message.</Text>
      </View>
    </ModalDemo>
  ),
};

export const LargeDrawerLight: Story = {
  args: {
    position: "bottom",
    size: "large",
    variant: "drawer",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ gap: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Large Drawer</Text>
        <Text>This drawer takes up most of the screen.</Text>
      </View>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const LargeDrawerDark: Story = {
  args: {
    position: "bottom",
    size: "large",
    variant: "drawer",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ gap: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Large Drawer</Text>
        <Text>This drawer takes up most of the screen.</Text>
      </View>
    </ModalDemo>
  ),
};

export const ScrollableContentLight: Story = {
  args: {
    size: "medium",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ gap: 8, paddingTop: 8 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Long Content</Text>
        <Text>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris.
        </Text>
        <Text>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident.
        </Text>
      </View>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const ScrollableContentDark: Story = {
  args: {
    size: "medium",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ gap: 8, paddingTop: 8 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Long Content</Text>
        <Text>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris.
        </Text>
        <Text>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident.
        </Text>
      </View>
    </ModalDemo>
  ),
};

export const MinimalContentLight: Story = {
  args: {
    size: "small",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text style={{ paddingTop: 8 }}>✓ Success</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const MinimalContentDark: Story = {
  args: {
    size: "small",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text style={{ paddingTop: 8 }}>✓ Success</Text>
    </ModalDemo>
  ),
};

export const CenteredFullscreenLight: Story = {
  args: {
    position: "center",
    size: "fullscreen",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 24 }}>Fullscreen Modal</Text>
      </View>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const CenteredFullscreenDark: Story = {
  args: {
    position: "center",
    size: "fullscreen",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 24 }}>Fullscreen Modal</Text>
      </View>
    </ModalDemo>
  ),
};

export const TopDrawerLight: Story = {
  args: {
    position: "top",
    size: "medium",
    variant: "drawer",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Top drawer notification</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const TopDrawerDark: Story = {
  args: {
    position: "top",
    size: "medium",
    variant: "drawer",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Top drawer notification</Text>
    </ModalDemo>
  ),
};

export const CustomStyledLight: Story = {
  render: () => (
    <ModalDemo
      style={{
        backgroundColor: "#F0F9FF",
        borderWidth: 2,
        borderColor: "#007AFF",
      }}
    >
      <Text style={{ paddingTop: 8 }}>Custom styled modal</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const CustomStyledDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <ModalDemo
      style={{
        backgroundColor: "#F0F9FF",
        borderWidth: 2,
        borderColor: "#007AFF",
      }}
    >
      <Text style={{ paddingTop: 8 }}>Custom styled modal</Text>
    </ModalDemo>
  ),
};

export const TopSmallLight: Story = {
  args: {
    position: "top",
    size: "small",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Small top-positioned modal</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const TopSmallDark: Story = {
  args: {
    position: "top",
    size: "small",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Small top-positioned modal</Text>
    </ModalDemo>
  ),
};

export const BottomPopupLight: Story = {
  args: {
    position: "bottom",
    variant: "popup",
  },
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Bottom popup modal</Text>
    </ModalDemo>
  ),
  decorators: [withLightTheme],
};

export const BottomPopupDark: Story = {
  args: {
    position: "bottom",
    variant: "popup",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <ModalDemo {...args}>
      <Text>Bottom popup modal</Text>
    </ModalDemo>
  ),
};
