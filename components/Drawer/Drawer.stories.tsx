// @ts-nocheck
import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Drawer } from "./Drawer";

const meta = {
  title: "Drawer",
  component: Drawer,
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

const DrawerNavMenuContent = () => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Pressable
        onPress={() => setVisible(true)}
        style={{ backgroundColor: "#007AFF", padding: 12, borderRadius: 8 }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>☰ Menu</Text>
      </Pressable>
      <Drawer
        visible={visible}
        onClose={() => setVisible(false)}
        position="left"
        title="Navigation"
      >
        <View style={{ gap: 16 }}>
          {["Home", "Profile", "Settings", "Help", "Log Out"].map((item) => (
            <Pressable key={item} onPress={() => setVisible(false)}>
              <Text style={{ fontSize: 16, color: "#000000" }}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </Drawer>
    </View>
  );
};

const DrawerFilterContent = () => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Pressable
        onPress={() => setVisible(true)}
        style={{ backgroundColor: "#FF9500", padding: 12, borderRadius: 8 }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>🔽 Filters</Text>
      </Pressable>
      <Drawer
        visible={visible}
        onClose={() => setVisible(false)}
        position="bottom"
        size="medium"
        title="Filter Options"
        showHandle
      >
        <View style={{ gap: 12 }}>
          <Text style={{ fontWeight: "600", color: "#000000" }}>Sort by</Text>
          {["Price: Low to High", "Price: High to Low", "Most Popular"].map(
            (opt) => (
              <Pressable key={opt} onPress={() => setVisible(false)}>
                <Text style={{ fontSize: 15, color: "#007AFF" }}>{opt}</Text>
              </Pressable>
            ),
          )}
        </View>
      </Drawer>
    </View>
  );
};

const DrawerWrapper = ({
  position,
  size,
  title,
  showHandle,
  backdrop,
  closeOnBackdrop,
  label,
}: {
  position?: "left" | "right" | "top" | "bottom";
  size?: "small" | "medium" | "large" | "full";
  title?: string;
  showHandle?: boolean;
  backdrop?: boolean;
  closeOnBackdrop?: boolean;
  label?: string;
}) => {
  const [visible, setVisible] = useState(false);
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Pressable
        onPress={() => setVisible(true)}
        style={{
          backgroundColor: "#007AFF",
          paddingVertical: 12,
          paddingHorizontal: 24,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
          {label ?? "Open Drawer"}
        </Text>
      </Pressable>
      <Drawer
        visible={visible}
        onClose={() => setVisible(false)}
        position={position}
        size={size}
        title={title}
        showHandle={showHandle}
        backdrop={backdrop}
        closeOnBackdrop={closeOnBackdrop}
      >
        <Text style={{ fontSize: 15, color: "#000000", lineHeight: 22 }}>
          Drawer content goes here. You can place any React Native elements
          inside the drawer panel.
        </Text>
      </Drawer>
    </View>
  );
};

// Theme variants
export const LeftPositionLight: Story = {
  render: () => <DrawerWrapper position="left" label="Open Left Drawer" />,
  decorators: [withLightTheme],
};

export const LeftPositionDark: Story = {
  render: () => <DrawerWrapper position="left" label="Open Left Drawer" />,
  decorators: [withDarkTheme],
};

export const RightPositionLight: Story = {
  render: () => <DrawerWrapper position="right" label="Open Right Drawer" />,
  decorators: [withLightTheme],
};

export const RightPositionDark: Story = {
  render: () => <DrawerWrapper position="right" label="Open Right Drawer" />,
  decorators: [withDarkTheme],
};

export const TopPositionLight: Story = {
  render: () => <DrawerWrapper position="top" label="Open Top Drawer" />,
  decorators: [withLightTheme],
};

export const TopPositionDark: Story = {
  render: () => <DrawerWrapper position="top" label="Open Top Drawer" />,
  decorators: [withDarkTheme],
};

export const BottomPositionLight: Story = {
  render: () => <DrawerWrapper position="bottom" label="Open Bottom Drawer" />,
  decorators: [withLightTheme],
};

export const BottomPositionDark: Story = {
  render: () => <DrawerWrapper position="bottom" label="Open Bottom Drawer" />,
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  render: () => (
    <DrawerWrapper position="left" size="small" label="Small Drawer" />
  ),
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  render: () => (
    <DrawerWrapper position="left" size="small" label="Small Drawer" />
  ),
  decorators: [withDarkTheme],
};

export const MediumSizeLight: Story = {
  render: () => (
    <DrawerWrapper position="left" size="medium" label="Medium Drawer" />
  ),
  decorators: [withLightTheme],
};

export const MediumSizeDark: Story = {
  render: () => (
    <DrawerWrapper position="left" size="medium" label="Medium Drawer" />
  ),
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  render: () => (
    <DrawerWrapper position="left" size="large" label="Large Drawer" />
  ),
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  render: () => (
    <DrawerWrapper position="left" size="large" label="Large Drawer" />
  ),
  decorators: [withDarkTheme],
};

export const FullSizeLight: Story = {
  render: () => (
    <DrawerWrapper position="left" size="full" label="Full Drawer" />
  ),
  decorators: [withLightTheme],
};

export const FullSizeDark: Story = {
  render: () => (
    <DrawerWrapper position="left" size="full" label="Full Drawer" />
  ),
  decorators: [withDarkTheme],
};

export const WithTitleLight: Story = {
  render: () => <DrawerWrapper position="left" title="Navigation" />,
  decorators: [withLightTheme],
};

export const WithTitleDark: Story = {
  render: () => <DrawerWrapper position="left" title="Navigation" />,
  decorators: [withDarkTheme],
};

export const RightWithTitleLight: Story = {
  render: () => <DrawerWrapper position="right" title="Settings" />,
  decorators: [withLightTheme],
};

export const RightWithTitleDark: Story = {
  render: () => <DrawerWrapper position="right" title="Settings" />,
  decorators: [withDarkTheme],
};

export const BottomWithTitleLight: Story = {
  render: () => <DrawerWrapper position="bottom" title="Filters" />,
  decorators: [withLightTheme],
};

export const BottomWithTitleDark: Story = {
  render: () => <DrawerWrapper position="bottom" title="Filters" />,
  decorators: [withDarkTheme],
};

export const WithHandleLight: Story = {
  render: () => (
    <DrawerWrapper position="bottom" showHandle label="Bottom with Handle" />
  ),
  decorators: [withLightTheme],
};

export const WithHandleDark: Story = {
  render: () => (
    <DrawerWrapper position="bottom" showHandle label="Bottom with Handle" />
  ),
  decorators: [withDarkTheme],
};

export const WithHandleNoTitleLight: Story = {
  render: () => (
    <DrawerWrapper position="bottom" showHandle={true} label="Handle only" />
  ),
  decorators: [withLightTheme],
};

export const WithHandleNoTitleDark: Story = {
  render: () => (
    <DrawerWrapper position="bottom" showHandle={true} label="Handle only" />
  ),
  decorators: [withDarkTheme],
};

export const NoBackdropLight: Story = {
  render: () => (
    <DrawerWrapper position="left" backdrop={false} label="No Backdrop" />
  ),
  decorators: [withLightTheme],
};

export const NoBackdropDark: Story = {
  render: () => (
    <DrawerWrapper position="left" backdrop={false} label="No Backdrop" />
  ),
  decorators: [withDarkTheme],
};

export const BackdropNoCloseLight: Story = {
  render: () => (
    <DrawerWrapper
      position="left"
      backdrop
      closeOnBackdrop={false}
      label="Tap backdrop (no close)"
    />
  ),
  decorators: [withLightTheme],
};

export const BackdropNoCloseDark: Story = {
  render: () => (
    <DrawerWrapper
      position="left"
      backdrop
      closeOnBackdrop={false}
      label="Tap backdrop (no close)"
    />
  ),
  decorators: [withDarkTheme],
};

export const NavMenuContentLight: Story = {
  render: () => <DrawerNavMenuContent />,
  decorators: [withLightTheme],
};

export const NavMenuContentDark: Story = {
  render: () => <DrawerNavMenuContent />,
  decorators: [withDarkTheme],
};

export const FilterContentLight: Story = {
  render: () => <DrawerFilterContent />,
  decorators: [withLightTheme],
};

export const FilterContentDark: Story = {
  render: () => <DrawerFilterContent />,
  decorators: [withDarkTheme],
};

export const RightLargeWithTitleLight: Story = {
  render: () => <DrawerWrapper position="right" size="large" title="Details" />,
  decorators: [withLightTheme],
};

export const RightLargeWithTitleDark: Story = {
  render: () => <DrawerWrapper position="right" size="large" title="Details" />,
  decorators: [withDarkTheme],
};

export const BottomSmallWithHandleLight: Story = {
  render: () => (
    <DrawerWrapper
      position="bottom"
      size="small"
      title="Quick Actions"
      showHandle
    />
  ),
  decorators: [withLightTheme],
};

export const BottomSmallWithHandleDark: Story = {
  render: () => (
    <DrawerWrapper
      position="bottom"
      size="small"
      title="Quick Actions"
      showHandle
    />
  ),
  decorators: [withDarkTheme],
};

export const TopMediumNoBackdropLight: Story = {
  render: () => (
    <DrawerWrapper
      position="top"
      size="medium"
      title="Notifications"
      backdrop={false}
    />
  ),
  decorators: [withLightTheme],
};

export const TopMediumNoBackdropDark: Story = {
  render: () => (
    <DrawerWrapper
      position="top"
      size="medium"
      title="Notifications"
      backdrop={false}
    />
  ),
  decorators: [withDarkTheme],
};

export const LeftFullWithTitleLight: Story = {
  render: () => (
    <DrawerWrapper position="left" size="full" title="Full-screen Drawer" />
  ),
  decorators: [withLightTheme],
};

export const LeftFullWithTitleDark: Story = {
  render: () => (
    <DrawerWrapper position="left" size="full" title="Full-screen Drawer" />
  ),
  decorators: [withDarkTheme],
};

export const BottomFullWithHandleLight: Story = {
  render: () => (
    <DrawerWrapper
      position="bottom"
      size="full"
      showHandle
      label="Full Bottom Drawer"
    />
  ),
  decorators: [withLightTheme],
};

export const BottomFullWithHandleDark: Story = {
  render: () => (
    <DrawerWrapper
      position="bottom"
      size="full"
      showHandle
      label="Full Bottom Drawer"
    />
  ),
  decorators: [withDarkTheme],
};

export const RightSmallNoTitleLight: Story = {
  render: () => (
    <DrawerWrapper position="right" size="small" label="Right Small" />
  ),
  decorators: [withLightTheme],
};

export const RightSmallNoTitleDark: Story = {
  render: () => (
    <DrawerWrapper position="right" size="small" label="Right Small" />
  ),
  decorators: [withDarkTheme],
};

export const TopSmallWithTitleLight: Story = {
  render: () => (
    <DrawerWrapper
      position="top"
      size="small"
      title="Alert"
      label="Top Small"
    />
  ),
  decorators: [withLightTheme],
};

export const TopSmallWithTitleDark: Story = {
  render: () => (
    <DrawerWrapper
      position="top"
      size="small"
      title="Alert"
      label="Top Small"
    />
  ),
  decorators: [withDarkTheme],
};

export const BottomLargeHandleNoBackdropLight: Story = {
  render: () => (
    <DrawerWrapper
      position="bottom"
      size="large"
      showHandle
      backdrop={false}
      label="Bottom Large No Backdrop"
    />
  ),
  decorators: [withLightTheme],
};

export const BottomLargeHandleNoBackdropDark: Story = {
  render: () => (
    <DrawerWrapper
      position="bottom"
      size="large"
      showHandle
      backdrop={false}
      label="Bottom Large No Backdrop"
    />
  ),
  decorators: [withDarkTheme],
};

export const LeftMediumNoCloseLight: Story = {
  render: () => (
    <DrawerWrapper
      position="left"
      size="medium"
      backdrop
      closeOnBackdrop={false}
      label="No close on backdrop"
    />
  ),
  decorators: [withLightTheme],
};

export const LeftMediumNoCloseDark: Story = {
  render: () => (
    <DrawerWrapper
      position="left"
      size="medium"
      backdrop
      closeOnBackdrop={false}
      label="No close on backdrop"
    />
  ),
  decorators: [withDarkTheme],
};

export const RightMediumWithTitleLight: Story = {
  render: () => (
    <DrawerWrapper
      position="right"
      size="medium"
      title="User Profile"
      label="Right Medium Title"
    />
  ),
  decorators: [withLightTheme],
};

export const RightMediumWithTitleDark: Story = {
  render: () => (
    <DrawerWrapper
      position="right"
      size="medium"
      title="User Profile"
      label="Right Medium Title"
    />
  ),
  decorators: [withDarkTheme],
};

export const TopLargeWithHandleLight: Story = {
  render: () => (
    <DrawerWrapper
      position="top"
      size="large"
      showHandle
      title="Search"
      label="Top Large"
    />
  ),
  decorators: [withLightTheme],
};

export const TopLargeWithHandleDark: Story = {
  render: () => (
    <DrawerWrapper
      position="top"
      size="large"
      showHandle
      title="Search"
      label="Top Large"
    />
  ),
  decorators: [withDarkTheme],
};

export const TopFullSizeLight: Story = {
  render: () => (
    <DrawerWrapper position="top" size="full" title="Full Top Drawer" label="Top Full" />
  ),
  decorators: [withLightTheme],
};

export const TopFullSizeDark: Story = {
  render: () => (
    <DrawerWrapper position="top" size="full" title="Full Top Drawer" label="Top Full" />
  ),
  decorators: [withDarkTheme],
};

export const RightFullSizeLight: Story = {
  render: () => (
    <DrawerWrapper position="right" size="full" title="Full Right Drawer" backdrop={false} label="Right Full" />
  ),
  decorators: [withLightTheme],
};

export const RightFullSizeDark: Story = {
  render: () => (
    <DrawerWrapper position="right" size="full" title="Full Right Drawer" backdrop={false} label="Right Full" />
  ),
  decorators: [withDarkTheme],
};
