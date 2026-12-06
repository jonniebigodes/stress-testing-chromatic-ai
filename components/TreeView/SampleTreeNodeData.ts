import type { TreeNode } from "./TreeView";
export const SampleTwoLevelNodes: TreeNode[] = [
  {
    key: "fruits",
    label: "Fruits",
    children: [
      { key: "apple", label: "Apple" },
      { key: "banana", label: "Banana" },
      { key: "cherry", label: "Cherry" },
    ],
  },
  {
    key: "vegetables",
    label: "Vegetables",
    children: [
      { key: "carrot", label: "Carrot" },
      { key: "pea", label: "Pea" },
    ],
  },
  { key: "other", label: "Other" },
];

export const SampleThreeLevelNodes: TreeNode[] = [
  {
    key: "src",
    label: "src",
    children: [
      {
        key: "components",
        label: "components",
        children: [
          { key: "button", label: "Button.tsx" },
          { key: "input", label: "Input.tsx" },
        ],
      },
      {
        key: "screens",
        label: "screens",
        children: [
          { key: "home", label: "Home.tsx" },
          { key: "profile", label: "Profile.tsx" },
        ],
      },
      { key: "app", label: "App.tsx" },
    ],
  },
  {
    key: "assets",
    label: "assets",
    children: [
      { key: "images", label: "images" },
      { key: "fonts", label: "fonts" },
    ],
  },
];

export const SampleWithIconsNodes: TreeNode[] = [
  {
    key: "design",
    label: "Design",
    icon: "🎨",
    children: [
      { key: "colors", label: "Colors", icon: "🎨" },
      { key: "typography", label: "Typography", icon: "🔡" },
    ],
  },
  {
    key: "dev",
    label: "Development",
    icon: "💻",
    children: [
      { key: "frontend", label: "Frontend", icon: "🖥️" },
      { key: "backend", label: "Backend", icon: "⚙️" },
    ],
  },
];

export const SampleWithDisabledNodes: TreeNode[] = [
  {
    key: "active",
    label: "Active Section",
    children: [
      { key: "item1", label: "Item One" },
      { key: "item2", label: "Item Two (disabled)", disabled: true },
    ],
  },
  {
    key: "locked",
    label: "Locked Section",
    disabled: true,
    children: [{ key: "secret", label: "Secret Item" }],
  },
];

export const SampleDeepNodes: TreeNode[] = [
  {
    key: "level1",
    label: "Level 1",
    children: [
      {
        key: "level2",
        label: "Level 2",
        children: [
          {
            key: "level3",
            label: "Level 3",
            children: [{ key: "level4", label: "Level 4 Leaf" }],
          },
        ],
      },
    ],
  },
];
