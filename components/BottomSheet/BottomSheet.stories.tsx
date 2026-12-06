// @ts-nocheck
import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import type { BottomSheetRef } from "./BottomSheet";
import { BottomSheet } from "./BottomSheet";

const meta = {
  title: "BottomSheet",
  component: BottomSheet,
  decorators: [
    (Story) => (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={{ padding: 44, flex: 1 }}>
          <Story />
        </View>
      </GestureHandlerRootView>
    ),
  ],
} satisfies Meta<typeof BottomSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Story helper ─────────────────────────────────────────────────────────────

const BottomSheetStoryWrapper = ({
  snapPoints,
  title,
  showHandle,
  showBackdrop,
  enablePanDownToClose,
  initialOpen = false,
  body,
}: {
  snapPoints?: (string | number)[];
  title?: string;
  showHandle?: boolean;
  showBackdrop?: boolean;
  enablePanDownToClose?: boolean;
  initialOpen?: boolean;
  body?: string;
}) => {
  const ref = useRef<BottomSheetRef>(null);

  return (
    <View style={{ flex: 1 }}>
      <Pressable
        onPress={() => ref.current?.open()}
        style={{
          backgroundColor: "#007AFF",
          paddingVertical: 12,
          paddingHorizontal: 24,
          borderRadius: 8,
          alignSelf: "flex-start",
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>Open Sheet</Text>
      </Pressable>

      <BottomSheet
        ref={ref}
        snapPoints={snapPoints}
        title={title}
        showHandle={showHandle}
        showBackdrop={showBackdrop}
        enablePanDownToClose={enablePanDownToClose}
        initialIndex={initialOpen ? 0 : -1}
      >
        <Text style={{ fontSize: 15, color: "#000000", lineHeight: 22 }}>
          {body ??
            "This is the bottom sheet content. Swipe down or tap the backdrop to close."}
        </Text>
      </BottomSheet>
    </View>
  );
};

const RichContentBottomSheet = () => {
  const ref = useRef<BottomSheetRef>(null);
  return (
    <View style={{ flex: 1 }}>
      <Pressable
        onPress={() => ref.current?.open()}
        style={{
          backgroundColor: "#007AFF",
          padding: 12,
          borderRadius: 8,
          alignSelf: "flex-start",
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
          Open Actions
        </Text>
      </Pressable>
      <BottomSheet
        ref={ref}
        title="Quick Actions"
        snapPoints={["40%"]}
        showHandle
      >
        <View style={{ gap: 16, paddingTop: 8 }}>
          {["Share", "Copy Link", "Save", "Report"].map((action) => (
            <Pressable key={action} onPress={() => ref.current?.close()}>
              <Text style={{ fontSize: 16, color: "#007AFF" }}>{action}</Text>
            </Pressable>
          ))}
        </View>
      </BottomSheet>
    </View>
  );
};

// Theme variants

/*  */
export const HalfScreenLight: Story = {
  render: () => <BottomSheetStoryWrapper snapPoints={["50%"]} />,
  decorators: [withLightTheme],
};

export const HalfScreenDark: Story = {
  render: () => <BottomSheetStoryWrapper snapPoints={["50%"]} />,
  decorators: [withDarkTheme],
};

export const TwoSnapPointsLight: Story = {
  render: () => <BottomSheetStoryWrapper snapPoints={["40%", "80%"]} />,
  decorators: [withLightTheme],
};

export const TwoSnapPointsDark: Story = {
  render: () => <BottomSheetStoryWrapper snapPoints={["40%", "80%"]} />,
  decorators: [withDarkTheme],
};

export const ThreeSnapPointsLight: Story = {
  render: () => <BottomSheetStoryWrapper snapPoints={["25%", "50%", "90%"]} />,
  decorators: [withLightTheme],
};

export const ThreeSnapPointsDark: Story = {
  render: () => <BottomSheetStoryWrapper snapPoints={["100%"]} />,
  decorators: [withDarkTheme],
};

export const FullScreenLight: Story = {
  render: () => <BottomSheetStoryWrapper snapPoints={["100%"]} />,
  decorators: [withLightTheme],
};

export const FullScreenDark: Story = {
  render: () => <BottomSheetStoryWrapper snapPoints={["100%"]} />,
  decorators: [withDarkTheme],
};

export const FixedHeightLight: Story = {
  render: () => <BottomSheetStoryWrapper snapPoints={[300]} />,
  decorators: [withLightTheme],
};

export const FixedHeightDark: Story = {
  render: () => <BottomSheetStoryWrapper snapPoints={[300]} />,
  decorators: [withDarkTheme],
};

export const WithTitleLight: Story = {
  render: () => <BottomSheetStoryWrapper title="Bottom Sheet" />,
  decorators: [withLightTheme],
};

export const WithTitleDark: Story = {
  render: () => <BottomSheetStoryWrapper title="Bottom Sheet" />,
  decorators: [withDarkTheme],
};

export const WithLongTitleLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      title="Select a payment method"
      snapPoints={["50%"]}
    />
  ),
  decorators: [withLightTheme],
};

export const WithLongTitleDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      title="Select a payment method"
      snapPoints={["50%"]}
    />
  ),
  decorators: [withDarkTheme],
};

export const WithHandleLight: Story = {
  render: () => <BottomSheetStoryWrapper showHandle />,
  decorators: [withLightTheme],
};

export const WithHandleDark: Story = {
  render: () => <BottomSheetStoryWrapper showHandle />,
  decorators: [withDarkTheme],
};

export const WithoutHandleLight: Story = {
  render: () => <BottomSheetStoryWrapper showHandle={false} />,
  decorators: [withLightTheme],
};

export const WithoutHandleDark: Story = {
  render: () => <BottomSheetStoryWrapper showHandle={false} />,
  decorators: [withDarkTheme],
};

export const WithBackdropLight: Story = {
  render: () => <BottomSheetStoryWrapper showBackdrop />,
  decorators: [withLightTheme],
};

export const WithBackdropDark: Story = {
  render: () => <BottomSheetStoryWrapper showBackdrop />,
  decorators: [withDarkTheme],
};

export const WithoutBackdropLight: Story = {
  render: () => <BottomSheetStoryWrapper showBackdrop={false} />,
  decorators: [withLightTheme],
};

export const WithoutBackdropDark: Story = {
  render: () => <BottomSheetStoryWrapper showBackdrop={false} />,
  decorators: [withDarkTheme],
};

export const PanDownEnabledLight: Story = {
  render: () => <BottomSheetStoryWrapper enablePanDownToClose />,
  decorators: [withLightTheme],
};

export const PanDownEnabledDark: Story = {
  render: () => <BottomSheetStoryWrapper enablePanDownToClose />,
  decorators: [withDarkTheme],
};

export const PanDownDisabledLight: Story = {
  render: () => <BottomSheetStoryWrapper enablePanDownToClose={false} />,
  decorators: [withLightTheme],
};

export const PanDownDisabledDark: Story = {
  render: () => <BottomSheetStoryWrapper enablePanDownToClose={false} />,
  decorators: [withDarkTheme],
};

export const ShortContentLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper body="Quick note. Done!" snapPoints={["25%"]} />
  ),
  decorators: [withLightTheme],
};

export const ShortContentDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper body="Quick note. Done!" snapPoints={["25%"]} />
  ),
  decorators: [withDarkTheme],
};

export const LongContentLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      body="This bottom sheet contains a longer block of text to demonstrate how content scrolls or reflows within the sheet panel. The sheet can expand to accommodate varying content heights depending on the snap points configured."
      snapPoints={["60%"]}
    />
  ),
  decorators: [withLightTheme],
};

export const LongContentDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      body="This bottom sheet contains a longer block of text to demonstrate how content scrolls or reflows within the sheet panel. The sheet can expand to accommodate varying content heights depending on the snap points configured."
      snapPoints={["60%"]}
    />
  ),
  decorators: [withDarkTheme],
};

export const RichContentLight: Story = {
  render: () => <RichContentBottomSheet />,
  decorators: [withLightTheme],
};

export const RichContentDark: Story = {
  render: () => <RichContentBottomSheet />,
  decorators: [withDarkTheme],
};

export const InitiallyOpenLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      initialOpen
      snapPoints={["50%"]}
      title="Initially Open"
    />
  ),
  decorators: [withLightTheme],
};

export const InitiallyOpenDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      initialOpen
      snapPoints={["50%"]}
      title="Initially Open"
    />
  ),
  decorators: [withDarkTheme],
};

export const TitleHandleBackdropLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      title="Full Featured"
      showHandle
      showBackdrop
      snapPoints={["50%", "85%"]}
    />
  ),
  decorators: [withLightTheme],
};

export const TitleHandleBackdropDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      title="Full Featured"
      showHandle
      showBackdrop
      snapPoints={["50%", "85%"]}
    />
  ),
  decorators: [withDarkTheme],
};

export const NarrowSheetNoHandleLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["25%"]}
      showHandle={false}
      showBackdrop
    />
  ),
  decorators: [withLightTheme],
};

export const NarrowSheetNoHandleDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["25%"]}
      showHandle={false}
      showBackdrop
    />
  ),
  decorators: [withDarkTheme],
};

export const PanDownWithThreeSnapsLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["25%", "50%", "75%"]}
      enablePanDownToClose
      showHandle
      title="Drag Me"
    />
  ),
  decorators: [withLightTheme],
};

export const PanDownWithThreeSnapsDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["25%", "50%", "75%"]}
      enablePanDownToClose
      showHandle
      title="Drag Me"
    />
  ),
  decorators: [withDarkTheme],
};

export const TitleNoBackdropLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      title="No Backdrop"
      showBackdrop={false}
      snapPoints={["50%"]}
    />
  ),
  decorators: [withLightTheme],
};

export const TitleNoBackdropDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      title="No Backdrop"
      showBackdrop={false}
      snapPoints={["50%"]}
    />
  ),
  decorators: [withDarkTheme],
};

export const HandleNoTitleLight: Story = {
  render: () => <BottomSheetStoryWrapper showHandle snapPoints={["40%"]} />,
  decorators: [withLightTheme],
};

export const HandleNoTitleDark: Story = {
  render: () => <BottomSheetStoryWrapper showHandle snapPoints={["40%"]} />,
  decorators: [withDarkTheme],
};

export const TallContentLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["75%"]}
      title="Tall Sheet"
      showHandle
      body="A taller sheet that takes up 75% of the screen. This allows for longer content."
    />
  ),
  decorators: [withLightTheme],
};

export const TallContentDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["75%"]}
      title="Tall Sheet"
      showHandle
      body="A taller sheet that takes up 75% of the screen. This allows for longer content."
    />
  ),
  decorators: [withDarkTheme],
};

export const SmallFixedHeightLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper snapPoints={[200]} title="Fixed 200px" />
  ),
  decorators: [withLightTheme],
};

export const SmallFixedHeightDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper snapPoints={[200]} title="Fixed 200px" />
  ),
  decorators: [withDarkTheme],
};

export const FullBackdropPanDownLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["100%"]}
      showBackdrop
      enablePanDownToClose
      title="Full Screen"
      showHandle
    />
  ),
  decorators: [withLightTheme],
};

export const FullBackdropPanDownDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["100%"]}
      showBackdrop
      enablePanDownToClose
      title="Full Screen"
      showHandle
    />
  ),
  decorators: [withDarkTheme],
};

export const TitleWithoutHandleLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["50%"]}
      title="Sheet Without Handle"
      showHandle={false}
      showBackdrop
      enablePanDownToClose
    />
  ),
  decorators: [withLightTheme],
};

export const TitleWithoutHandleDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["50%"]}
      title="Sheet Without Handle"
      showHandle={false}
      showBackdrop
      enablePanDownToClose
    />
  ),
  decorators: [withDarkTheme],
};

export const NoBackdropNoPanDownLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["50%"]}
      showBackdrop={false}
      enablePanDownToClose={false}
    />
  ),
  decorators: [withLightTheme],
};

export const NoBackdropNoPanDownDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["50%"]}
      showBackdrop={false}
      enablePanDownToClose={false}
    />
  ),
  decorators: [withDarkTheme],
};

export const FullScreenWithTitleLight: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["100%"]}
      title="Full Screen Sheet"
      showHandle
    />
  ),
  decorators: [withLightTheme],
};

export const FullScreenWithTitleDark: Story = {
  render: () => (
    <BottomSheetStoryWrapper
      snapPoints={["100%"]}
      title="Full Screen Sheet"
      showHandle
    />
  ),
  decorators: [withDarkTheme],
};
