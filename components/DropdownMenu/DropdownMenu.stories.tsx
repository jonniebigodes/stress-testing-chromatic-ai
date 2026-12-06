import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";
import { Button } from "../Button/Button";
import { DropdownMenu } from "./DropdownMenu";
import {
  SampleDataDropDownMenu,
  SampleDataDropDownMenuIcons,
  SampleDataDropDownMenuNoPress,
} from "./SampleDataDropDownMenu";

const meta = {
  title: "DropdownMenu",
  component: DropdownMenu,
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const WithButtonTriggerLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: ({ items }) => (
    <DropdownMenu trigger={<Button label="Open Menu" />} items={items} />
  ),
  decorators: [withLightTheme],
};

export const WithButtonTriggerDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: ({ items }) => (
    <DropdownMenu trigger={<Button label="Open Menu" />} items={items} />
  ),
  decorators: [withDarkTheme],
};

export const WithTextTriggerLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: ({ items }) => (
    <DropdownMenu
      trigger={
        <Text style={{ fontSize: 16, color: "#007AFF" }}>Click Me ▼</Text>
      }
      items={items}
    />
  ),
  decorators: [withLightTheme],
};

export const WithTextTriggerDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: ({ items }) => (
    <DropdownMenu
      trigger={
        <Text style={{ fontSize: 16, color: "#007AFF" }}>Click Me ▼</Text>
      }
      items={items}
    />
  ),
  decorators: [withDarkTheme],
};

export const WithIconTriggerLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: ({ items }) => (
    <DropdownMenu
      trigger={<Text style={{ fontSize: 24 }}>⋮</Text>}
      items={items}
    />
  ),
  decorators: [withLightTheme],
};

export const WithIconTriggerDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: ({ items }) => (
    <DropdownMenu
      trigger={<Text style={{ fontSize: 24 }}>⋮</Text>}
      items={items}
    />
  ),
  decorators: [withDarkTheme],
};

export const DefaultVariantLight: Story = {
  args: {
    variant: "default",
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Default" />}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    variant: "default",
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Default" />}
      items={args.items}
    />
  ),
  decorators: [withDarkTheme],
};

export const MenuVariantLight: Story = {
  args: {
    variant: "menu",
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Menu" />}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const MenuVariantDark: Story = {
  args: {
    variant: "menu",
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Menu" />}
      items={args.items}
    />
  ),
  decorators: [withDarkTheme],
};

export const ContextVariantLight: Story = {
  args: {
    variant: "context",
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Context" />}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const ContextVariantDark: Story = {
  args: {
    variant: "context",
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Context" />}
      items={args.items}
    />
  ),
};

export const TwoItemsLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 2),
  },
  render: ({ items }) => (
    <DropdownMenu trigger={<Button label="Open" />} items={items} />
  ),
  decorators: [withLightTheme],
};

export const TwoItemsDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 2),
  },
  decorators: [withDarkTheme],
  render: ({ items }) => (
    <DropdownMenu trigger={<Button label="Open" />} items={items} />
  ),
};

export const FiveItemsLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 5),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Open" />}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const FiveItemsDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 5),
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Open" />}
      items={args.items}
    />
  ),
};

export const TenItemsLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 10),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Many Options" />}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const TenItemsDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 10),
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Many Options" />}
      items={args.items}
    />
  ),
};

export const WithIconsLight: Story = {
  decorators: [withLightTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="With Icons" />}
      items={[
        { value: "1", label: "Home", icon: <Text>🏠</Text> },
        { value: "2", label: "Settings", icon: <Text>⚙️</Text> },
        { value: "3", label: "Profile", icon: <Text>👤</Text> },
      ]}
    />
  ),
};

export const WithIconsDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="With Icons" />}
      items={[
        { value: "1", label: "Home", icon: <Text>🏠</Text> },
        { value: "2", label: "Settings", icon: <Text>⚙️</Text> },
        { value: "3", label: "Profile", icon: <Text>👤</Text> },
      ]}
    />
  ),
};

export const WithDisabledItemLight: Story = {
  args: {
    items: [
      { value: "1", label: "Enabled" },
      { value: "2", label: "Disabled", disabled: true },
      { value: "3", label: "Enabled" },
    ],
  },
  render: (args) => (
    <DropdownMenu trigger={<Button label="Open" />} items={args.items} />
  ),
  decorators: [withLightTheme],
};

export const WithDisabledItemDark: Story = {
  args: {
    items: [
      { value: "1", label: "Enabled" },
      { value: "2", label: "Disabled", disabled: true },
      { value: "3", label: "Enabled" },
    ],
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu trigger={<Button label="Open" />} items={args.items} />
  ),
};

export const MultipleDisabledLight: Story = {
  args: {
    items: [
      { value: "1", label: "Option 1", onPress: () => {} },
      { value: "2", label: "Disabled 1", disabled: true },
      { value: "3", label: "Option 3", onPress: () => {} },
      { value: "4", label: "Disabled 2", disabled: true },
    ],
  },
  render: (args) => (
    <DropdownMenu trigger={<Button label="Open" />} items={args.items} />
  ),
  decorators: [withLightTheme],
};

export const MultipleDisabledDark: Story = {
  args: {
    items: [
      { value: "1", label: "Option 1", onPress: () => {} },
      { value: "2", label: "Disabled 1", disabled: true },
      { value: "3", label: "Option 3", onPress: () => {} },
      { value: "4", label: "Disabled 2", disabled: true },
    ],
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu trigger={<Button label="Open" />} items={args.items} />
  ),
};

export const LongLabelsLight: Story = {
  args: {
    items: [
      {
        value: "1",
        label: "This is a very long option label that might wrap",
        onPress: () => {},
      },
      {
        value: "2",
        label: "Another long option with lots of text",
        onPress: () => {},
      },
      { value: "3", label: "Short" },
    ],
  },
  render: (args) => (
    <DropdownMenu trigger={<Button label="Open" />} items={args.items} />
  ),
  decorators: [withLightTheme],
};

export const LongLabelsDark: Story = {
  args: {
    items: [
      {
        value: "1",
        label: "This is a very long option label that might wrap",
        onPress: () => {},
      },
      {
        value: "2",
        label: "Another long option with lots of text",
        onPress: () => {},
      },
      { value: "3", label: "Short" },
    ],
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu trigger={<Button label="Open" />} items={args.items} />
  ),
};

export const ShortLabelsLight: Story = {
  args: {
    items: [
      { value: "1", label: "A" },
      { value: "2", label: "B" },
      { value: "3", label: "C" },
    ],
  },
  render: (args) => (
    <DropdownMenu trigger={<Button label="Open" />} items={args.items} />
  ),
  decorators: [withLightTheme],
};

export const ShortLabelsDark: Story = {
  args: {
    items: [
      { value: "1", label: "A" },
      { value: "2", label: "B" },
      { value: "3", label: "C" },
    ],
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu trigger={<Button label="Open" />} items={args.items} />
  ),
};

export const ActionMenuLight: Story = {
  decorators: [withLightTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Actions" />}
      items={[
        { value: "edit", label: "Edit", icon: <Text>✏️</Text> },
        { value: "copy", label: "Copy", icon: <Text>📋</Text> },
        { value: "delete", label: "Delete", icon: <Text>🗑️</Text> },
      ]}
    />
  ),
};

export const ActionMenuDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Actions" />}
      items={[
        { value: "edit", label: "Edit", icon: <Text>✏️</Text> },
        { value: "copy", label: "Copy", icon: <Text>📋</Text> },
        { value: "delete", label: "Delete", icon: <Text>🗑️</Text> },
      ]}
    />
  ),
};

export const FileMenuLight: Story = {
  args: {
    items: [
      { value: "new", label: "New" },
      { value: "open", label: "Open" },
      { value: "save", label: "Save" },
      { value: "close", label: "Close" },
    ],
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Text style={{ fontSize: 16, fontWeight: "bold" }}>File ▼</Text>}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const FileMenuDark: Story = {
  args: {
    items: [
      { value: "new", label: "New" },
      { value: "open", label: "Open" },
      { value: "save", label: "Save" },
      { value: "close", label: "Close" },
    ],
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Text style={{ fontSize: 16, fontWeight: "bold" }}>File ▼</Text>}
      items={args.items}
    />
  ),
};

export const ScrollableMenuLight: Story = {
  args: {
    items: SampleDataDropDownMenu,
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Long List" />}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const ScrollableMenuDark: Story = {
  args: {
    items: SampleDataDropDownMenu,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Long List" />}
      items={args.items}
    />
  ),
};

export const WithDividersLight: Story = {
  args: {
    items: SampleDataDropDownMenuNoPress,
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Menu" />}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const WithDividersDark: Story = {
  args: {
    items: SampleDataDropDownMenuNoPress,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Menu" />}
      items={args.items}
    />
  ),
};

export const MixedContentLight: Story = {
  decorators: [withLightTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Mixed" />}
      items={[
        { value: "1", label: "Text Only" },
        { value: "2", label: "With Icon", icon: <Text>⭐</Text> },
        { value: "3", label: "Disabled", disabled: true },
        { value: "4", label: "Long Label Here" },
      ]}
    />
  ),
};

export const MixedContentDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Mixed" />}
      items={[
        { value: "1", label: "Text Only" },
        { value: "2", label: "With Icon", icon: <Text>⭐</Text> },
        { value: "3", label: "Disabled", disabled: true },
        { value: "4", label: "Long Label Here" },
      ]}
    />
  ),
};

export const SingleItemLight: Story = {
  args: {
    items: [{ value: "1", label: "Only Option" }],
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Open" />}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const SingleItemDark: Story = {
  args: {
    items: [{ value: "1", label: "Only Option" }],
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Open" />}
      items={args.items}
    />
  ),
};

export const EmojiLabelsLight: Story = {
  args: {
    items: SampleDataDropDownMenuIcons,
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Text style={{ fontSize: 20 }}>😀</Text>}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const EmojiLabelsDark: Story = {
  args: {
    items: SampleDataDropDownMenuIcons,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Text style={{ fontSize: 20 }}>😀</Text>}
      items={args.items}
    />
  ),
};

export const AllDisabledLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3).map((item) => ({
      ...item,
      disabled: true,
    })),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="All Disabled" />}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const AllDisabledDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3).map((item) => ({
      ...item,
      disabled: true,
    })),
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="All Disabled" />}
      items={args.items}
    />
  ),
};

export const CustomTriggerStyleLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={
        <View
          style={{
            padding: 12,
            backgroundColor: "#007AFF",
            borderRadius: 8,
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>
            Custom Trigger ▼
          </Text>
        </View>
      }
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const CustomTriggerStyleDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={
        <View
          style={{
            padding: 12,
            backgroundColor: "#007AFF",
            borderRadius: 8,
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>
            Custom Trigger ▼
          </Text>
        </View>
      }
      items={args.items}
    />
  ),
};

export const IconOnlyTriggerLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Text style={{ fontSize: 28 }}>☰</Text>}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const IconOnlyTriggerDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      trigger={<Text style={{ fontSize: 28 }}>☰</Text>}
      items={args.items}
    />
  ),
};

export const MinimalMenuLight: Story = {
  args: {
    items: [
      { value: "1", label: "Yes" },
      { value: "2", label: "No" },
    ],
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Text style={{ color: "#007AFF" }}>···</Text>}
      items={args.items}
    />
  ),
  decorators: [withLightTheme],
};

export const MinimalMenuDark: Story = {
  args: {
    items: [
      { value: "1", label: "Yes" },
      { value: "2", label: "No" },
    ],
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Text style={{ color: "#007AFF" }}>···</Text>}
      items={args.items}
    />
  ),
  decorators: [withDarkTheme],
};

export const SettingsMenuLight: Story = {
  decorators: [withLightTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Text style={{ fontSize: 24 }}>⚙️</Text>}
      items={[
        { value: "account", label: "Account", icon: <Text>👤</Text>, onPress: () => {} },
        { value: "privacy", label: "Privacy", icon: <Text>🔒</Text>, onPress: () => {} },
        { value: "notifications", label: "Notifications", icon: <Text>🔔</Text>, onPress: () => {} },
        { value: "help", label: "Help", icon: <Text>❓</Text>, onPress: () => {} },
      ]}
    />
  ),
};

export const SettingsMenuDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Text style={{ fontSize: 24 }}>⚙️</Text>}
      items={[
        { value: "account", label: "Account", icon: <Text>👤</Text>, onPress: () => {} },
        { value: "privacy", label: "Privacy", icon: <Text>🔒</Text>, onPress: () => {} },
        { value: "notifications", label: "Notifications", icon: <Text>🔔</Text>, onPress: () => {} },
        { value: "help", label: "Help", icon: <Text>❓</Text>, onPress: () => {} },
      ]}
    />
  ),
};

export const TopRightMenuVariantLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Menu" />}
      items={args.items}
      position="top-right"
      variant="menu"
    />
  ),
  decorators: [withLightTheme],
};

export const TopRightMenuVariantDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Menu" />}
      items={args.items}
      position="top-right"
      variant="menu"
    />
  ),
};

export const BottomRightContextVariantLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Context" />}
      items={args.items}
      position="bottom-right"
      variant="context"
    />
  ),
  decorators: [withLightTheme],
};

export const BottomRightContextVariantDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Context" />}
      items={args.items}
      position="bottom-right"
      variant="context"
    />
  ),
};

export const TopLeftContextVariantLight: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Context" />}
      items={args.items}
      position="top-left"
      variant="context"
    />
  ),
  decorators: [withLightTheme],
};

export const TopLeftContextVariantDark: Story = {
  args: {
    items: SampleDataDropDownMenu.slice(0, 3),
  },
  render: (args) => (
    <DropdownMenu
      {...args}
      trigger={<Button label="Context" />}
      items={args.items}
      position="top-left"
      variant="context"
    />
  ),
  decorators: [withDarkTheme],
};
