export const SampleListData = [
  { id: "1", content: "Item 1" },
  { id: "2", content: "Item 2" },
  { id: "3", content: "Item 3" },
  { id: "4", content: "Item 4" },
  { id: "5", content: "Item 5" },
  { id: "6", content: "Item 6" },
  { id: "7", content: "Item 7" },
  { id: "8", content: "Item 8" },
  { id: "9", content: "Item 9" },
  { id: "10", content: "Item 10" },
  { id: "11", content: "Item 11" },
  { id: "12", content: "Item 12" },
  { id: "13", content: "Item 13" },
  { id: "14", content: "Item 14" },
  { id: "15", content: "Item 15" },
  { id: "16", content: "Item 16" },
  { id: "17", content: "Item 17" },
  { id: "18", content: "Item 18" },
  { id: "19", content: "Item 19" },
  { id: "20", content: "Item 20" },
];

/** Common subsets of `SampleListData` — stable references for list stories. */
export const sampleListItemsThree = SampleListData.slice(0, 3);
export const sampleListItemsFive = SampleListData.slice(0, 5);
export const sampleListItemsSix = SampleListData.slice(0, 6);
export const sampleListItemsTen = SampleListData.slice(0, 10);

export const SampleVariableHeightItems = [
  { id: "1", content: "Short" },
  {
    id: "2",
    content:
      "This is a much longer item with more text to demonstrate variable heights",
  },
  { id: "3", content: "Medium length item" },
  {
    id: "4",
    content:
      "Another long one with lots of text that will wrap to multiple lines",
  },
  {
    id: "5",
    content:
      "Very long item with lots of text that will wrap to multiple lines",
  },
  { id: "6", content: "Short" },
  { id: "7", content: "Medium length item" },
  {
    id: "8",
    content:
      "Very long item with lots of text that will wrap to multiple lines",
  },
  { id: "9", content: "Short" },
  { id: "10", content: "Medium length item" },
  {
    id: "11",
    content:
      "Very long item with lots of text that will wrap to multiple lines",
  },
  { id: "12", content: "Short" },
  { id: "13", content: "Medium length item" },
  {
    id: "14",
    content:
      "Very long item with lots of text that will wrap to multiple lines",
  },
  { id: "15", content: "Short" },
  { id: "16", content: "Medium length item" },
  {
    id: "17",
    content:
      "Very long item with lots of text that will wrap to multiple lines",
  },
  { id: "18", content: "A" },
  {
    id: "19",
    content:
      "Another long item with lots of text that will wrap to multiple lines and will not break the layout",
  },
  {
    id: "20",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur viverra turpis ut posuere vestibulum. In consectetur tellus vehicula aliquam elementum. Duis pulvinar sem sed diam rhoncus iaculis. Morbi in diam et nibh vestibulum euismod et et odio. Vivamus mattis justo ut eros gravida tincidunt. Maecenas nec facilisis dolor. Curabitur rutrum vel nibh quis elementum. Suspendisse aliquet vel sem tempor euismod. Phasellus faucibus diam nisl, vitae rutrum ante commodo id. Fusce non fermentum nulla, in tincidunt nunc. Quisque vestibulum imperdiet enim, quis ultricies turpis fringilla tincidunt. Pellentesque nec vestibulum urna. Vestibulum dignissim arcu nec erat dictum, id dapibus velit accumsan. Aenean tellus tellus, rhoncus eget nunc sed, aliquam posuere arcu. In ut ultrices purus. Etiam commodo quam enim, ac congue erat mattis non. Etiam sodales laoreet dapibus.",
  },
];

export const SampleColoredItems = [
  { id: "1", content: "Red", color: "#FF3B30" },
  { id: "2", content: "Green", color: "#34C759" },
  { id: "3", content: "Blue", color: "#007AFF" },
  { id: "4", content: "Orange", color: "#FF9500" },
  { id: "5", content: "Purple", color: "#AF52DE" },
  { id: "6", content: "Pink", color: "#FF2D55" },
  { id: "7", content: "Brown", color: "#A2855E" },
  { id: "8", content: "Gray", color: "#8E8E93" },
  { id: "9", content: "Black", color: "#000000" },
  { id: "10", content: "White", color: "#FFFFFF" },
  { id: "11", content: "Yellow", color: "#FFCC00" },
  { id: "12", content: "Teal", color: "#5AC8FA" },
];

export const SampleItemsWithIcons = [
  { id: "1", content: "Home", icon: "🏠" },
  { id: "2", content: "Work", icon: "💼" },
  { id: "3", content: "School", icon: "🎓" },
  { id: "4", content: "Gym", icon: "🏋️" },
  { id: "5", content: "Settings", icon: "⚙️" },
  { id: "6", content: "Profile", icon: "👤" },
  { id: "7", content: "Messages", icon: "💬" },
  { id: "8", content: "Notifications", icon: "🔔" },
  { id: "9", content: "Help", icon: "❓" },
  { id: "10", content: "Logout", icon: "🚪" },
  { id: "11", content: "Search", icon: "🔍" },
];

export const SampleToDoItems = [
  { id: "1", content: "Buy groceries", done: false },
  { id: "2", content: "Finish report", done: true },
  { id: "3", content: "Call mom", done: false },
  { id: "4", content: "Fix bug", done: true },
  { id: "5", content: "Read book", done: false },
  { id: "6", content: "Buy groceries", done: false },
  { id: "7", content: "Finish report", done: true },
  { id: "8", content: "Call mom", done: false },
  { id: "9", content: "Fix issue", done: true },
  { id: "10", content: "Read book", done: false },
];

export const SampleContactsItems = [
  { id: "1", content: "Alice Johnson", phone: "(555) 123-4567" },
  { id: "2", content: "Bob Smith", phone: "(555) 234-5678" },
  { id: "3", content: "Carol White", phone: "(555) 345-6789" },
  { id: "4", content: "David Brown", phone: "(555) 456-7890" },
  { id: "5", content: "Eve Martinez", phone: "(555) 567-8901" },
  { id: "6", content: "Frank Lee", phone: "(555) 678-9012" },
  { id: "7", content: "Grace Kim", phone: "(555) 789-0123" },
  { id: "8", content: "Hank Wilson", phone: "(555) 890-1234" },
  { id: "9", content: "Ivy Davis", phone: "(555) 901-2345" },
  { id: "10", content: "Jack Wilson", phone: "(555) 012-3456" },
];
