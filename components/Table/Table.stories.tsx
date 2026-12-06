import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import type { ComponentType } from "react";
import { Text, View } from "react-native";
import type {
  Employee,
  FinancialRow,
  Order,
  Product,
  Task,
  User,
} from "./SampleTableData";
import {
  SampleEmployeeColumns,
  SampleEmployees,
  SampleFinancialColumns,
  SampleFinancialRows,
  SampleOrderColumns,
  SampleOrders,
  SampleProductColumns,
  SampleProducts,
  SampleTasks,
  SampleUserColumns,
  SampleUsers,
} from "./SampleTableData";
import { Table, type TableColumn, type TableProps } from "./Table";

const meta: Meta<ComponentType<TableProps<any>>> = {
  title: "Table",
  component: Table as ComponentType<TableProps<any>>,
  // Default args cover required props so individual stories can use render-only form
  args: {
    columns: [] as TableColumn<any>[],
    data: [] as any[],
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Shared data fixtures ────────────────────────────────────────────────────

// Theme variants
export const DefaultLight: Story = {
  args: {
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
  },

  decorators: [withDarkTheme],
};

export const StripedVariantLight: Story = {
  args: {
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
    variant: "striped",
  },

  decorators: [withLightTheme],
};

export const StripedVariantDark: Story = {
  args: {
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
    variant: "striped",
  },
  decorators: [withDarkTheme],
};

export const BorderedVariantLight: Story = {
  args: {
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
    variant: "bordered",
  },
  decorators: [withLightTheme],
};

export const BorderedVariantDark: Story = {
  args: {
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
    variant: "bordered",
  },
  decorators: [withDarkTheme],
};

export const SortableColumnsLight: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
  },

  decorators: [withLightTheme],
};

export const SortableColumnsDark: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
  },
  decorators: [withDarkTheme],
};

export const SortedAscendingLight: Story = {
  args: {
    sortKey: "name",
    sortDirection: "asc",
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
  },
  decorators: [withLightTheme],
};

export const SortedAscendingDark: Story = {
  args: {
    sortKey: "name",
    sortDirection: "asc",
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
  },
  decorators: [withDarkTheme],
};

export const SortedDescendingLight: Story = {
  args: {
    sortKey: "name",
    sortDirection: "desc",
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
  },

  decorators: [withLightTheme],
};

export const SortedDescendingDark: Story = {
  args: {
    sortKey: "name",
    sortDirection: "desc",
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
  },

  decorators: [withDarkTheme],
};

export const SortedByRoleLight: Story = {
  args: {
    sortKey: "role",
    sortDirection: "asc",
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
  },
  decorators: [withLightTheme],
};

export const SortedByRoleDark: Story = {
  args: {
    sortKey: "role",
    sortDirection: "asc",
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
  },
  decorators: [withDarkTheme],
};

export const SingleSortableColumnLight: Story = {
  render: () => (
    <Table
      columns={[
        { key: "name", header: "Name", sortable: true, width: 150 },
        { key: "email", header: "Email", width: 200 },
        { key: "role", header: "Role", width: 120 },
      ]}
      data={SampleUsers.slice(0, 5)}
    />
  ),
  decorators: [withLightTheme],
};

export const SingleSortableColumnDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <Table
      columns={[
        { key: "name", header: "Name", sortable: true, width: 150 },
        { key: "email", header: "Email", width: 200 },
        { key: "role", header: "Role", width: 120 },
      ]}
      data={SampleUsers.slice(0, 5)}
    />
  ),
};

export const SortableNumericColumnLight: Story = {
  args: {
    data: SampleProducts,
    columns: SampleProductColumns as TableColumn<Product>[],
    sortKey: "price",
    sortDirection: "asc",
  },
  decorators: [withLightTheme],
};

export const SortableNumericColumnDark: Story = {
  args: {
    data: SampleProducts,
    columns: SampleProductColumns as TableColumn<Product>[],
    sortKey: "price",
    sortDirection: "asc",
  },

  decorators: [withDarkTheme],
};

export const SelectableRowsLight: Story = {
  args: {
    selectable: true,
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
  },

  decorators: [withLightTheme],
};

export const SelectableRowsDark: Story = {
  args: {
    selectable: true,
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
  },

  decorators: [withDarkTheme],
};

export const PreselectedRowsLight: Story = {
  args: {
    selectable: true,
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
    selectedRows: ["1", "3"],
  },
  decorators: [withLightTheme],
};

export const PreselectedRowsDark: Story = {
  args: {
    selectable: true,
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
    selectedRows: ["1", "3"],
  },

  decorators: [withDarkTheme],
};

export const AllRowsSelectedLight: Story = {
  args: {
    selectable: true,
    data: SampleUsers.slice(0, 4),
    columns: SampleUserColumns as TableColumn<User>[],
    selectedRows: ["1", "2", "3", "4"],
  },

  decorators: [withLightTheme],
};

export const AllRowsSelectedDark: Story = {
  args: {
    selectable: true,
    data: SampleUsers.slice(0, 4),
    columns: SampleUserColumns as TableColumn<User>[],
    selectedRows: ["1", "2", "3", "4"],
  },

  decorators: [withDarkTheme],
};

export const IndeterminateSelectAllLight: Story = {
  args: {
    selectable: true,
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
    selectedRows: ["2", "4"],
  },
  decorators: [withLightTheme],
};

export const IndeterminateSelectAllDark: Story = {
  args: {
    selectable: true,
    data: SampleUsers.slice(0, 5),
    columns: SampleUserColumns as TableColumn<User>[],
    selectedRows: ["2", "4"],
  },

  decorators: [withDarkTheme],
};

export const SelectableSingleRowLight: Story = {
  args: {
    selectable: true,
    data: [SampleUsers[0]],
    columns: SampleUserColumns as TableColumn<User>[],
  },

  decorators: [withLightTheme],
};

export const SelectableSingleRowDark: Story = {
  args: {
    selectable: true,
    data: [SampleUsers[0]],
    columns: SampleUserColumns as TableColumn<User>[],
  },
  decorators: [withDarkTheme],
};

export const PaginatedDefaultLight: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
    paginated: true,
    pageSize: 3,
  },

  decorators: [withLightTheme],
};

export const PaginatedDefaultDark: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
    paginated: true,
    pageSize: 3,
  },

  decorators: [withDarkTheme],
};

export const PaginationPageTwoLight: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
    paginated: true,
    pageSize: 3,
    currentPage: 1,
  },

  decorators: [withLightTheme],
};

export const PaginationPageTwoDark: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
    paginated: true,
    pageSize: 3,
    currentPage: 1,
  },

  decorators: [withDarkTheme],
};

export const PaginationLastPageLight: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
    paginated: true,
    pageSize: 3,
    currentPage: 2,
  },

  decorators: [withLightTheme],
};

export const PaginationLastPageDark: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
    paginated: true,
    pageSize: 3,
    currentPage: 2,
  },

  decorators: [withDarkTheme],
};

export const SmallPageSizeLight: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
    paginated: true,
    pageSize: 2,
  },

  decorators: [withLightTheme],
};

export const SmallPageSizeDark: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
    paginated: true,
    pageSize: 2,
  },
  decorators: [withDarkTheme],
};

export const LargePageSizeLight: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
    paginated: true,
    pageSize: 10,
  },
  decorators: [withLightTheme],
};

export const LargePageSizeDark: Story = {
  args: {
    data: SampleUsers,
    columns: SampleUserColumns as TableColumn<User>[],
    paginated: true,
    pageSize: 10,
  },
  decorators: [withDarkTheme],
};

export const SinglePagePaginationLight: Story = {
  args: {
    paginated: true,
    pageSize: 10,
    data: SampleUsers.slice(0, 3),
    columns: SampleUserColumns as TableColumn<User>[],
  },

  decorators: [withLightTheme],
};

export const SinglePagePaginationDark: Story = {
  args: {
    paginated: true,
    pageSize: 10,
    data: SampleUsers.slice(0, 3),
    columns: SampleUserColumns as TableColumn<User>[],
  },
  decorators: [withDarkTheme],
};

export const SortableAndSelectableLight: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: SampleUsers.slice(0, 5),
    selectable: true,
  },
  decorators: [withLightTheme],
};

export const SortableAndSelectableDark: Story = {
  args: {
    paginated: true,
    pageSize: 10,
    data: SampleUsers.slice(0, 3),
    columns: SampleUserColumns as TableColumn<User>[],
  },
  decorators: [withDarkTheme],
};

export const PaginatedAndSelectableLight: Story = {
  args: {
    paginated: true,
    pageSize: 10,
    data: SampleUsers.slice(0, 3),
    columns: SampleUserColumns as TableColumn<User>[],
    selectable: true,
  },

  decorators: [withLightTheme],
};

export const PaginatedAndSelectableDark: Story = {
  args: {
    paginated: true,
    pageSize: 10,
    data: SampleUsers.slice(0, 3),
    columns: SampleUserColumns as TableColumn<User>[],
    selectable: true,
  },
  decorators: [withDarkTheme],
};

export const SortableAndPaginatedLight: Story = {
  args: {
    columns: SampleProductColumns as TableColumn<Product>[],
    data: SampleProducts,
    paginated: true,
    pageSize: 4,
    sortKey: "price",
    sortDirection: "asc",
  },
  decorators: [withLightTheme],
};

export const SortableAndPaginatedDark: Story = {
  args: {
    columns: SampleProductColumns as TableColumn<Product>[],
    data: SampleProducts,
    paginated: true,
    pageSize: 4,
    sortKey: "price",
    sortDirection: "asc",
  },
  decorators: [withDarkTheme],
};

export const FullFeaturedLight: Story = {
  args: {
    columns: SampleProductColumns as TableColumn<Product>[],
    data: SampleProducts,
    paginated: true,
    pageSize: 4,
    sortKey: "price",
    sortDirection: "asc",
    selectable: true,
    variant: "striped",
    caption: "Product Inventory",
  },
  decorators: [withLightTheme],
};

export const FullFeaturedDark: Story = {
  args: {
    columns: SampleProductColumns as TableColumn<Product>[],
    data: SampleProducts,
    paginated: true,
    pageSize: 4,
    sortKey: "price",
    sortDirection: "asc",
    selectable: true,
    variant: "striped",
    caption: "Product Inventory",
  },

  decorators: [withDarkTheme],
};

export const FullFeaturedBorderedLight: Story = {
  args: {
    columns: SampleProductColumns as TableColumn<Product>[],
    data: SampleProducts,
    paginated: true,
    pageSize: 4,
    sortKey: "price",
    sortDirection: "asc",
    selectable: true,
    variant: "bordered",
    caption: "User Directory",
  },
  decorators: [withLightTheme],
};

export const FullFeaturedBorderedDark: Story = {
  args: {
    columns: SampleProductColumns as TableColumn<Product>[],
    data: SampleProducts,
    paginated: true,
    pageSize: 4,
    sortKey: "price",
    sortDirection: "asc",
    selectable: true,
    variant: "bordered",
    caption: "User Directory",
  },

  decorators: [withDarkTheme],
};

export const EmptyTableLight: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: [] as { id: string }[],
  },
  decorators: [withLightTheme],
};

export const EmptyTableDark: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: [] as { id: string }[],
  },
  decorators: [withDarkTheme],
};

export const EmptyTableCustomMessageLight: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: [] as { id: string }[],
    emptyMessage: "No SampleUsers found. Try adjusting your filters.",
  },
  decorators: [withLightTheme],
};

export const EmptyTableCustomMessageDark: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: [] as { id: string }[],
    emptyMessage: "No SampleUsers found. Try adjusting your filters.",
  },
  decorators: [withDarkTheme],
};

export const LoadingStateLight: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: [] as { id: string }[],
    loading: true,
  },
  decorators: [withLightTheme],
};

export const LoadingStateDark: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: [] as { id: string }[],
    loading: true,
  },
  decorators: [withDarkTheme],
};

export const LoadingWithExistingDataLight: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: SampleUsers,
    loading: true,
  },
  decorators: [withLightTheme],
};

export const LoadingWithExistingDataDark: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: SampleUsers,
    loading: true,
  },
  decorators: [withDarkTheme],
};

export const SingleRowLight: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: [SampleUsers[0]],
  },
  decorators: [withLightTheme],
};

export const SingleRowDark: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: [SampleUsers[0]],
  },
  decorators: [withDarkTheme],
};

export const SingleColumnLight: Story = {
  args: {
    columns: [{ key: "name", header: "Name", sortable: true, width: 200 }],
    data: SampleUsers.slice(0, 5),
  },
  decorators: [withLightTheme],
};

export const SingleColumnDark: Story = {
  args: {
    columns: [{ key: "name", header: "Name", sortable: true, width: 200 }],
    data: SampleUsers.slice(0, 5),
  },
  decorators: [withDarkTheme],
};

export const WideTableLight: Story = {
  args: {
    columns: [
      { key: "id", header: "ID", width: 60 },
      { key: "name", header: "Name", sortable: true, width: 140 },
      { key: "email", header: "Email", width: 180 },
      { key: "role", header: "Role", sortable: true, width: 110 },
      { key: "status", header: "Status", width: 90 },
      { key: "department", header: "Department", width: 120 },
      { key: "location", header: "Location", width: 120 },
    ],
    data: SampleUsers.slice(0, 4).map((u) => ({
      ...u,
      department: "Engineering",
      location: "Remote",
    })),
  },
  decorators: [withLightTheme],
};

export const WideTableDark: Story = {
  args: {
    columns: [
      { key: "id", header: "ID", width: 60 },
      { key: "name", header: "Name", sortable: true, width: 140 },
      { key: "email", header: "Email", width: 180 },
      { key: "role", header: "Role", sortable: true, width: 110 },
      { key: "status", header: "Status", width: 90 },
      { key: "department", header: "Department", width: 120 },
      { key: "location", header: "Location", width: 120 },
    ],
    data: SampleUsers.slice(0, 4).map((u) => ({
      ...u,
      department: "Engineering",
      location: "Remote",
    })),
  },
  decorators: [withDarkTheme],
};

export const NarrowColumnsLight: Story = {
  args: {
    columns: [
      { key: "name", header: "Name", sortable: true, width: 80 },
      { key: "role", header: "Role", width: 70 },
      { key: "status", header: "Status", width: 70 },
    ],
    data: SampleUsers.slice(0, 5),
  },
  decorators: [withLightTheme],
};

export const NarrowColumnsDark: Story = {
  args: {
    columns: [
      { key: "name", header: "Name", sortable: true, width: 80 },
      { key: "role", header: "Role", width: 70 },
      { key: "status", header: "Status", width: 70 },
    ],
    data: SampleUsers.slice(0, 5),
  },
  decorators: [withDarkTheme],
};

export const WithStatusBadgeLight: Story = {
  render: () => {
    const statusColors: Record<string, { bg: string; text: string }> = {
      Active: { bg: "#D1FAE5", text: "#065F46" },
      Inactive: { bg: "#FEE2E2", text: "#991B1B" },
      Pending: { bg: "#FEF3C7", text: "#92400E" },
    };

    const columns: TableColumn<User>[] = [
      { key: "name", header: "Name", sortable: true, width: 140 },
      { key: "email", header: "Email", width: 180 },
      { key: "role", header: "Role", width: 110 },
      {
        key: "status",
        header: "Status",
        width: 100,
        render: (value) => {
          const label = String(value ?? "Unknown");
          const colors = statusColors[label] ?? {
            bg: "#F3F4F6",
            text: "#374151",
          };
          return (
            <View
              style={{
                backgroundColor: colors.bg,
                borderRadius: 12,
                paddingHorizontal: 8,
                paddingVertical: 3,
                alignSelf: "flex-start",
              }}
            >
              <Text
                style={{ fontSize: 12, fontWeight: "600", color: colors.text }}
              >
                {label}
              </Text>
            </View>
          );
        },
      },
    ];
    return <Table columns={columns} data={SampleUsers} />;
  },
  decorators: [withLightTheme],
};

export const WithStatusBadgeDark: Story = {
  render: () => {
    const statusColors: Record<string, { bg: string; text: string }> = {
      Active: { bg: "#D1FAE5", text: "#065F46" },
      Inactive: { bg: "#FEE2E2", text: "#991B1B" },
      Pending: { bg: "#FEF3C7", text: "#92400E" },
    };

    const columns: TableColumn<User>[] = [
      { key: "name", header: "Name", sortable: true, width: 140 },
      { key: "email", header: "Email", width: 180 },
      { key: "role", header: "Role", width: 110 },
      {
        key: "status",
        header: "Status",
        width: 100,
        render: (value) => {
          const label = String(value ?? "Unknown");
          const colors = statusColors[label] ?? {
            bg: "#F3F4F6",
            text: "#374151",
          };
          return (
            <View
              style={{
                backgroundColor: colors.bg,
                borderRadius: 12,
                paddingHorizontal: 8,
                paddingVertical: 3,
                alignSelf: "flex-start",
              }}
            >
              <Text
                style={{ fontSize: 12, fontWeight: "600", color: colors.text }}
              >
                {label}
              </Text>
            </View>
          );
        },
      },
    ];
    return <Table columns={columns} data={SampleUsers} />;
  },
  decorators: [withDarkTheme],
};

export const WithNumericAlignmentLight: Story = {
  args: {
    columns: SampleProductColumns as TableColumn<Product>[],
    data: SampleProducts.slice(0, 5),
    variant: "striped",
  },
  decorators: [withLightTheme],
};

export const WithNumericAlignmentDark: Story = {
  args: {
    columns: SampleProductColumns as TableColumn<Product>[],
    data: SampleProducts.slice(0, 5),
    variant: "striped",
  },
  decorators: [withDarkTheme],
};

export const WithFormattedPriceLight: Story = {
  render: () => {
    const columns: TableColumn<Product>[] = [
      { key: "name", header: "Product", sortable: true, width: 160 },
      { key: "category", header: "Category", width: 110 },
      {
        key: "price",
        header: "Price",
        sortable: true,
        width: 90,
        align: "right",
        render: (value) => (
          <Text style={{ fontSize: 14, color: "#333333", fontWeight: "500" }}>
            ${Number(value).toFixed(2)}
          </Text>
        ),
      },
      {
        key: "stock",
        header: "Stock",
        sortable: true,
        width: 80,
        align: "right",
        render: (value) => {
          const qty = Number(value);
          return (
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: qty === 0 ? "#FF3B30" : qty < 10 ? "#FF9500" : "#34C759",
              }}
            >
              {qty}
            </Text>
          );
        },
      },
    ];

    return <Table columns={columns} data={SampleProducts} variant="striped" />;
  },
  decorators: [withLightTheme],
};

export const WithFormattedPriceDark: Story = {
  render: () => {
    const columns: TableColumn<Product>[] = [
      { key: "name", header: "Product", sortable: true, width: 160 },
      { key: "category", header: "Category", width: 110 },
      {
        key: "price",
        header: "Price",
        sortable: true,
        width: 90,
        align: "right",
        render: (value) => (
          <Text style={{ fontSize: 14, color: "#333333", fontWeight: "500" }}>
            ${Number(value).toFixed(2)}
          </Text>
        ),
      },
      {
        key: "stock",
        header: "Stock",
        sortable: true,
        width: 80,
        align: "right",
        render: (value) => {
          const qty = Number(value);
          return (
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: qty === 0 ? "#FF3B30" : qty < 10 ? "#FF9500" : "#34C759",
              }}
            >
              {qty}
            </Text>
          );
        },
      },
    ];

    return <Table columns={columns} data={SampleProducts} variant="striped" />;
  },
  decorators: [withDarkTheme],
};

export const WithCaptionLight: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: SampleUsers.slice(0, 4),
    caption: "Team Members",
  },
  decorators: [withLightTheme],
};

export const WithCaptionDark: Story = {
  args: {
    columns: SampleUserColumns as TableColumn<User>[],
    data: SampleUsers.slice(0, 4),
    caption: "Team Members",
  },
  decorators: [withDarkTheme],
};

export const WithCaptionAndStripesLight: Story = {
  args: {
    columns: SampleProductColumns as TableColumn<Product>[],
    data: SampleProducts.slice(0, 5),
    variant: "striped",
    caption: "Inventory Overview",
  },

  decorators: [withLightTheme],
};

export const WithCaptionAndStripesDark: Story = {
  args: {
    columns: SampleProductColumns as TableColumn<Product>[],
    data: SampleProducts.slice(0, 5),
    variant: "striped",
    caption: "Inventory Overview",
  },
  decorators: [withDarkTheme],
};

export const EmployeesTableLight: Story = {
  args: {
    columns: SampleEmployeeColumns as TableColumn<Employee>[],
    data: SampleEmployees.slice(0, 5),
    paginated: true,
    pageSize: 4,
    sortKey: "date",
    sortDirection: "desc",
    caption: "Employee Directory",
  },
  decorators: [withLightTheme],
};

export const EmployeesTableDark: Story = {
  args: {
    columns: SampleEmployeeColumns as TableColumn<Employee>[],
    data: SampleEmployees.slice(0, 5),
    paginated: true,
    pageSize: 4,
    sortKey: "date",
    sortDirection: "desc",
    caption: "Employee Directory",
  },
  decorators: [withDarkTheme],
};

export const OrdersTableLight: Story = {
  args: {
    columns: SampleOrderColumns as TableColumn<Order>[],
    data: SampleOrders,
    paginated: true,
    pageSize: 4,
    sortKey: "date",
    sortDirection: "desc",
    caption: "Recent Orders",
  },

  decorators: [withLightTheme],
};

export const OrdersTableDark: Story = {
  args: {
    columns: SampleOrderColumns as TableColumn<Order>[],
    data: SampleOrders,
    paginated: true,
    pageSize: 4,
    sortKey: "date",
    sortDirection: "desc",
    caption: "Recent Orders",
  },
  decorators: [withDarkTheme],
};

export const FinancialDataLight: Story = {
  args: {
    columns: SampleFinancialColumns as TableColumn<FinancialRow>[],
    data: SampleFinancialRows,
    variant: "bordered",
    caption: "Quarterly Financials",
  },
  decorators: [withLightTheme],
};

export const FinancialDataDark: Story = {
  args: {
    columns: SampleFinancialColumns as TableColumn<FinancialRow>[],
    data: SampleFinancialRows,
    variant: "bordered",
    caption: "Quarterly Financials",
  },

  decorators: [withDarkTheme],
};

export const TasksTableLight: Story = {
  args: {
    selectable: true,
    paginated: true,
    pageSize: 4,
    variant: "striped",
    caption: "Sprint Tasks",
    data: SampleTasks,
  },
  render: (args) => {
    const columns: TableColumn<Task>[] = [
      { key: "title", header: "Task", sortable: true, width: 170 },
      { key: "assignee", header: "Assignee", sortable: true, width: 120 },
      { key: "priority", header: "Priority", sortable: true, width: 90 },
      { key: "due", header: "Due Date", sortable: true, width: 110 },
      {
        key: "done",
        header: "Done",
        width: 70,
        align: "center",
        render: (value) => (
          <Text style={{ fontSize: 16 }}>{value ? "✅" : "⬜"}</Text>
        ),
      },
    ];
    const { columns: _omit, ...tableArgs } = args;
    return (
      <Table<Task> {...(tableArgs as TableProps<Task>)} columns={columns} />
    );
  },
  decorators: [withLightTheme],
};

export const TasksTableDark: Story = {
  args: {
    selectable: true,
    paginated: true,
    pageSize: 4,
    variant: "striped",
    caption: "Sprint Tasks",
    data: SampleTasks,
  },
  render: (args) => {
    const columns: TableColumn<Task>[] = [
      { key: "title", header: "Task", sortable: true, width: 170 },
      { key: "assignee", header: "Assignee", sortable: true, width: 120 },
      { key: "priority", header: "Priority", sortable: true, width: 90 },
      { key: "due", header: "Due Date", sortable: true, width: 110 },
      {
        key: "done",
        header: "Done",
        width: 70,
        align: "center",
        render: (value) => (
          <Text style={{ fontSize: 16 }}>{value ? "✅" : "⬜"}</Text>
        ),
      },
    ];
    const { columns: _omit, ...tableArgs } = args;
    return (
      <Table<Task> {...(tableArgs as TableProps<Task>)} columns={columns} />
    );
  },
  decorators: [withDarkTheme],
};
