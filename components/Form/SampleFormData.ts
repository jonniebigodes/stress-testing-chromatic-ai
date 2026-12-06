import type { TextStyle } from "react-native";

/** Shared demo field style for Form story `TextInput` blocks. */
export const formStoryDemoInputStyle: TextStyle = {
  borderWidth: 1,
  borderColor: "#D1D1D6",
  borderRadius: 8,
  paddingVertical: 12,
  paddingHorizontal: 16,
  fontSize: 14,
};

export const formStoryDemoMultilineInputStyle: TextStyle = {
  ...formStoryDemoInputStyle,
  minHeight: 100,
};
