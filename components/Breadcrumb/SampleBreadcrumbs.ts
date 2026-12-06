export const SampleBreadcrumbs = [
  { key: "home", label: "Home" },
  { key: "products", label: "Products" },
  { key: "electronics", label: "Electronics" },
  { key: "phones", label: "Phones" },
  { key: "apple", label: "Apple" },
  { key: "iphone", label: "iPhone" },
  { key: "page", label: "iPhone 16 Pro" },
  { key: "settings", label: "Settings", disabled: true },
  { key: "profile", label: "Profile and Settings" },
  { key: "another item", label: "some other item" },
  { key: "home", label: "Home", disabled: true },
  { key: "cat", label: "Category", disabled: true },
  { key: "page", label: "Page", disabled: true },
  { key: "current", label: "Current Page", disabled: true },
  { key: "next", label: "Next Page" },
  { key: "last", label: "Last Page" },
  { key: "account", label: "Account settings for user management" },
  {
    key: "larger",
    label: "large label item that exceeds normal length with more text",
  },
  {
    key: "even larger",
    label:
      "An even larger label item that exceeds normal length with more text",
  },
  {
    key: "disabled larger",
    label: "Disabled larger item that exceeds normal length with more text",
    disabled: true,
  },
];

export const SamplelDisabledBreadcrumbs = SampleBreadcrumbs.filter(
  (item) => item.disabled !== undefined,
);
export const SamplelargerBreadcrumbs = SampleBreadcrumbs.filter(
  (item) => item.label.length > 10,
);
