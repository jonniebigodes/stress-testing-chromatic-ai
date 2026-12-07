import type { Preview } from "@storybook/react-native";
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  // Enable this for the first build
  /* decorators: [
    (Story) => (
      <View
        style={{ padding: 56, flex: 1, borderColor: "red", borderWidth: 6 }}
      >
        <Story />
      </View>
    ),
  ], */
};

export default preview;
