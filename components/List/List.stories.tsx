import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import type { ComponentType } from "react";
import { Pressable, Text, View } from "react-native";
import { List, type ListProps } from "./List";
import {
  SampleColoredItems,
  SampleContactsItems,
  SampleItemsWithIcons,
  SampleListData,
  sampleListItemsFive,
  sampleListItemsSix,
  sampleListItemsTen,
  sampleListItemsThree,
  SampleToDoItems,
  SampleVariableHeightItems,
} from "./ListSampleData";

const meta: Meta<ComponentType<ListProps<any>>> = {
  title: "List",
  component: List as ComponentType<ListProps<any>>,
};

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    items: sampleListItemsThree,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    items: sampleListItemsThree,
  },
  decorators: [withDarkTheme],
};

export const WithDividersLight: Story = {
  args: {
    items: sampleListItemsThree,
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const WithDividersDark: Story = {
  args: {
    items: sampleListItemsThree,
    dividers: true,
  },
  decorators: [withDarkTheme],
};

export const BorderedVariantLight: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const BorderedVariantDark: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
};

export const FilledVariantLight: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "filled",
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 8 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const FilledVariantDark: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "filled",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 8 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const WithHeaderLight: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      header={<Text style={{ fontSize: 18, fontWeight: "bold" }}>My List</Text>}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const WithHeaderDark: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      header={<Text style={{ fontSize: 18, fontWeight: "bold" }}>My List</Text>}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const WithFooterLight: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "bordered",
  },
  render: (args) => (
    <List
      {...args}
      footer={<Text style={{ fontSize: 12, color: "#8E8E93" }}>3 items</Text>}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const WithFooterDark: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "bordered",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      footer={<Text style={{ fontSize: 12, color: "#8E8E93" }}>3 items</Text>}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const WithHeaderAndFooterLight: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      header={<Text style={{ fontSize: 18, fontWeight: "bold" }}>Tasks</Text>}
      footer={<Text style={{ fontSize: 12, color: "#8E8E93" }}>Total: 3</Text>}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const WithHeaderAndFooterDark: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      header={<Text style={{ fontSize: 18, fontWeight: "bold" }}>Tasks</Text>}
      footer={<Text style={{ fontSize: 12, color: "#8E8E93" }}>Total: 3</Text>}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const EmptyListLight: Story = {
  args: {
    items: [],
    variant: "bordered",
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const EmptyListDark: Story = {
  args: {
    items: [],
    variant: "bordered",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const CustomEmptyMessageLight: Story = {
  args: {
    items: [],
    variant: "bordered",
    emptyMessage: "Nothing to see here!",
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const CustomEmptyMessageDark: Story = {
  args: {
    items: [],
    variant: "bordered",
    emptyMessage: "Nothing to see here!",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const CustomEmptyComponentLight: Story = {
  args: {
    items: [],
    variant: "filled",
  },
  render: (args) => (
    <List
      {...args}
      emptyComponent={
        <View style={{ paddingVertical: 32, alignItems: "center" }}>
          <Text style={{ fontSize: 24 }}>📭</Text>
          <Text style={{ marginTop: 8, color: "#8E8E93" }}>Empty mailbox</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const CustomEmptyComponentDark: Story = {
  args: {
    items: [],
    variant: "filled",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      emptyComponent={
        <View style={{ paddingVertical: 32, alignItems: "center" }}>
          <Text style={{ fontSize: 24 }}>📭</Text>
          <Text style={{ marginTop: 8, color: "#8E8E93" }}>Empty mailbox</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const SingleItemLight: Story = {
  args: {
    items: [{ id: "1", content: "Only one item" }],
    variant: "bordered",
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const SingleItemDark: Story = {
  args: {
    items: [{ id: "1", content: "Only one item" }],
    variant: "bordered",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const ManyItemsLight: Story = {
  args: {
    items: SampleListData,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const ManyItemsDark: Story = {
  args: {
    items: SampleListData,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const ComplexItemsLight: Story = {
  args: {
    items: sampleListItemsFive,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 16,
            flexDirection: "row",
            gap: 12,
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 40,
              height: 40,
              backgroundColor: "#007AFF",
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>
              {item.id}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "600" }}>{item.content}</Text>
            <Text style={{ fontSize: 12, color: "#8E8E93", marginTop: 2 }}>
              Description for {item.content}
            </Text>
          </View>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const ComplexItemsDark: Story = {
  args: {
    items: sampleListItemsFive,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 16,
            flexDirection: "row",
            gap: 12,
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 40,
              height: 40,
              backgroundColor: "#007AFF",
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>
              {item.id}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "600" }}>{item.content}</Text>
            <Text style={{ fontSize: 12, color: "#8E8E93", marginTop: 2 }}>
              Description for {item.content}
            </Text>
          </View>
        </View>
      )}
    />
  ),
};

export const ClickableItemsLight: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <Pressable
          style={({ pressed }) => ({
            paddingVertical: 12,
            paddingHorizontal: 16,
            backgroundColor: pressed ? "#F5F5F5" : "transparent",
          })}
          onPress={() => {}}
        >
          <Text>{item.content}</Text>
        </Pressable>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const ClickableItemsDark: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <Pressable
          style={({ pressed }) => ({
            paddingVertical: 12,
            paddingHorizontal: 16,
            backgroundColor: pressed ? "#F5F5F5" : "transparent",
          })}
          onPress={() => {}}
        >
          <Text>{item.content}</Text>
        </Pressable>
      )}
    />
  ),
};

export const HorizontalListLight: Story = {
  args: {
    items: sampleListItemsTen,
    horizontal: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            width: 80,
            height: 80,
            backgroundColor: "#007AFF",
            borderRadius: 8,
            alignItems: "center",
            justifyContent: "center",
            marginHorizontal: 4,
          }}
        >
          <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
            {item.content}
          </Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const HorizontalListDark: Story = {
  args: {
    items: sampleListItemsTen,
    horizontal: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            width: 80,
            height: 80,
            backgroundColor: "#007AFF",
            borderRadius: 8,
            alignItems: "center",
            justifyContent: "center",
            marginHorizontal: 4,
          }}
        >
          <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
            {item.content}
          </Text>
        </View>
      )}
    />
  ),
};

export const HorizontalCardsLight: Story = {
  args: {
    items: sampleListItemsFive,
    horizontal: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            width: 150,
            height: 100,
            backgroundColor: "white",
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#E5E5EA",
            padding: 12,
            marginHorizontal: 4,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "600" }}>
            {item.content}
          </Text>
          <Text style={{ fontSize: 12, color: "#8E8E93", marginTop: 4 }}>
            Some description
          </Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const HorizontalCardsDark: Story = {
  args: {
    items: sampleListItemsFive,
    horizontal: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            width: 150,
            height: 100,
            backgroundColor: "white",
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#E5E5EA",
            padding: 12,
            marginHorizontal: 4,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "600" }}>
            {item.content}
          </Text>
          <Text style={{ fontSize: 12, color: "#8E8E93", marginTop: 4 }}>
            Some description
          </Text>
        </View>
      )}
    />
  ),
};

export const VariableHeightItemsLight: Story = {
  args: {
    items: SampleVariableHeightItems,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const VariableHeightItemsDark: Story = {
  args: {
    items: SampleVariableHeightItems,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const ColoredItemsLight: Story = {
  args: {
    items: SampleColoredItems,
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 16,
            flexDirection: "row",
            gap: 12,
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: item.color,
            }}
          />
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const ColoredItemsDark: Story = {
  args: {
    items: SampleColoredItems,
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 16,
            flexDirection: "row",
            gap: 12,
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: item.color,
            }}
          />
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const WithIconsLight: Story = {
  args: {
    items: SampleItemsWithIcons,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 16,
            flexDirection: "row",
            gap: 12,
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 20 }}>{item.icon}</Text>
          <Text style={{ fontSize: 14 }}>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const WithIconsDark: Story = {
  args: {
    items: SampleItemsWithIcons,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 16,
            flexDirection: "row",
            gap: 12,
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 20 }}>{item.icon}</Text>
          <Text style={{ fontSize: 14 }}>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const AlternatingColorsLight: Story = {
  args: {
    items: sampleListItemsSix,
    variant: "bordered",
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item, index }) => (
        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 16,
            backgroundColor: index % 2 === 0 ? "white" : "#F9F9F9",
          }}
        >
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const AlternatingColorsDark: Story = {
  args: {
    items: sampleListItemsSix,
    variant: "bordered",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item, index }) => (
        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 16,
            backgroundColor: index % 2 === 0 ? "white" : "#F9F9F9",
          }}
        >
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const CompactLight: Story = {
  args: {
    items: sampleListItemsTen,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 6, paddingHorizontal: 12 }}>
          <Text style={{ fontSize: 12 }}>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const CompactDark: Story = {
  args: {
    items: sampleListItemsTen,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 6, paddingHorizontal: 12 }}>
          <Text style={{ fontSize: 12 }}>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const SpaciousLight: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "filled",
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 20, paddingHorizontal: 20 }}>
          <Text style={{ fontSize: 16 }}>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const SpaciousDark: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "filled",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 20, paddingHorizontal: 20 }}>
          <Text style={{ fontSize: 16 }}>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const TodoListLight: Story = {
  args: {
    items: SampleToDoItems,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      header={<Text style={{ fontSize: 18, fontWeight: "bold" }}>Tasks</Text>}
      footer={<Text style={{ fontSize: 12, color: "#8E8E93" }}>4 tasks</Text>}
      renderItem={({ item }) => (
        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 16,
            flexDirection: "row",
            gap: 12,
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 20,
              height: 20,
              borderRadius: 10,
              borderWidth: 2,
              borderColor: item.done ? "#34C759" : "#D1D1D6",
              backgroundColor: item.done ? "#34C759" : "transparent",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {item.done && (
              <Text style={{ color: "white", fontSize: 10 }}>✓</Text>
            )}
          </View>
          <Text
            style={{
              textDecorationLine: item.done ? "line-through" : "none",
              color: item.done ? "#8E8E93" : "#000000",
            }}
          >
            {item.content}
          </Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const TodoListDark: Story = {
  args: {
    items: SampleToDoItems,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      header={<Text style={{ fontSize: 18, fontWeight: "bold" }}>Tasks</Text>}
      footer={<Text style={{ fontSize: 12, color: "#8E8E93" }}>4 tasks</Text>}
      renderItem={({ item }) => (
        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 16,
            flexDirection: "row",
            gap: 12,
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 20,
              height: 20,
              borderRadius: 10,
              borderWidth: 2,
              borderColor: item.done ? "#34C759" : "#D1D1D6",
              backgroundColor: item.done ? "#34C759" : "transparent",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {item.done && (
              <Text style={{ color: "white", fontSize: 10 }}>✓</Text>
            )}
          </View>
          <Text
            style={{
              textDecorationLine: item.done ? "line-through" : "none",
              color: item.done ? "#8E8E93" : "#000000",
            }}
          >
            {item.content}
          </Text>
        </View>
      )}
    />
  ),
};

export const ContactsLight: Story = {
  args: {
    items: SampleContactsItems,
    variant: "bordered",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      header={
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Contacts</Text>
      }
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 14, fontWeight: "600" }}>
            {item.content}
          </Text>
          <Text style={{ fontSize: 12, color: "#8E8E93", marginTop: 2 }}>
            {item.phone}
          </Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const ContactsDark: Story = {
  args: {
    items: SampleContactsItems,
    variant: "bordered",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      header={
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Contacts</Text>
      }
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 14, fontWeight: "600" }}>
            {item.content}
          </Text>
          <Text style={{ fontSize: 12, color: "#8E8E93", marginTop: 2 }}>
            {item.phone}
          </Text>
        </View>
      )}
    />
  ),
};

export const FilledWithDividersLight: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "filled",
    dividers: true,
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 10, paddingHorizontal: 12 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const FilledWithDividersDark: Story = {
  args: {
    items: sampleListItemsThree,
    variant: "filled",
    dividers: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View style={{ paddingVertical: 10, paddingHorizontal: 12 }}>
          <Text>{item.content}</Text>
        </View>
      )}
    />
  ),
};

export const HorizontalBorderedLight: Story = {
  args: {
    items: sampleListItemsFive,
    horizontal: true,
    variant: "bordered",
  },
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            width: 100,
            height: 60,
            alignItems: "center",
            justifyContent: "center",
            marginHorizontal: 4,
          }}
        >
          <Text style={{ fontWeight: "600" }}>{item.content}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const HorizontalBorderedDark: Story = {
  args: {
    items: sampleListItemsFive,
    horizontal: true,
    variant: "bordered",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <List
      {...args}
      renderItem={({ item }) => (
        <View
          style={{
            width: 100,
            height: 60,
            alignItems: "center",
            justifyContent: "center",
            marginHorizontal: 4,
          }}
        >
          <Text style={{ fontWeight: "600" }}>{item.content}</Text>
        </View>
      )}
    />
  ),
};
