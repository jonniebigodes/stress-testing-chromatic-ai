import type { TableColumn } from "./Table";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}
export interface Employee {
  id: string;
  name: string;
  department: string;
  title: string;
  salary: number;
  yearsExp: number;
}
export interface Order {
  id: string;
  orderId: string;
  customer: string;
  amount: number;
  status: string;
  date: string;
}

export interface FinancialRow {
  id: string;
  quarter: string;
  revenue: number;
  expenses: number;
  profit: number;
  margin: number;
}

export interface Task {
  id: string;
  title: string;
  assignee: string;
  priority: string;
  due: string;
  done: boolean;
}

export const SampleUserColumns: TableColumn<User>[] = [
  { key: "name", header: "Name", sortable: true, width: 130 },
  { key: "email", header: "Email", width: 190 },
  { key: "role", header: "Role", sortable: true, width: 110 },
  { key: "status", header: "Status", width: 90 },
];

export const SampleUsers: User[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@example.com",
    role: "Editor",
    status: "Active",
  },
  {
    id: "3",
    name: "Carol White",
    email: "carol@example.com",
    role: "Viewer",
    status: "Inactive",
  },
  {
    id: "4",
    name: "David Brown",
    email: "david@example.com",
    role: "Editor",
    status: "Active",
  },
  {
    id: "5",
    name: "Eve Martinez",
    email: "eve@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: "6",
    name: "Frank Lee",
    email: "frank@example.com",
    role: "Viewer",
    status: "Pending",
  },
  {
    id: "7",
    name: "Grace Kim",
    email: "grace@example.com",
    role: "Editor",
    status: "Active",
  },
  {
    id: "8",
    name: "Hank Wilson",
    email: "hank@example.com",
    role: "Viewer",
    status: "Inactive",
  },
];

export const SampleProductColumns: TableColumn<Product>[] = [
  { key: "name", header: "Product", sortable: true, width: 150 },
  { key: "category", header: "Category", sortable: true, width: 110 },
  { key: "price", header: "Price", sortable: true, width: 80, align: "right" },
  { key: "stock", header: "Stock", sortable: true, width: 80, align: "right" },
];

export const SampleProducts: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 89.99,
    stock: 42,
  },
  {
    id: "2",
    name: "Leather Wallet",
    category: "Accessories",
    price: 34.99,
    stock: 120,
  },
  {
    id: "3",
    name: "Running Shoes",
    category: "Footwear",
    price: 119.99,
    stock: 8,
  },
  {
    id: "4",
    name: "Coffee Maker",
    category: "Appliances",
    price: 59.99,
    stock: 33,
  },
  {
    id: "5",
    name: "Desk Lamp",
    category: "Furniture",
    price: 29.99,
    stock: 75,
  },
  { id: "6", name: "Yoga Mat", category: "Sports", price: 24.99, stock: 0 },
  {
    id: "7",
    name: "Backpack",
    category: "Accessories",
    price: 49.99,
    stock: 56,
  },
  {
    id: "8",
    name: "Water Bottle",
    category: "Sports",
    price: 19.99,
    stock: 200,
  },
];

export const SampleEmployeeColumns: TableColumn<Employee>[] = [
  { key: "name", header: "Employee", sortable: true, width: 150 },
  { key: "department", header: "Dept.", sortable: true, width: 110 },
  { key: "title", header: "Title", width: 140 },
  {
    key: "salary",
    header: "Salary",
    sortable: true,
    width: 100,
    align: "right",
  },
  {
    key: "yearsExp",
    header: "Exp (yrs)",
    sortable: true,
    width: 90,
    align: "right",
  },
];

export const SampleEmployees: Employee[] = [
  {
    id: "1",
    name: "Sarah Connor",
    department: "Engineering",
    title: "Senior Dev",
    salary: 120000,
    yearsExp: 8,
  },
  {
    id: "2",
    name: "John Reese",
    department: "Design",
    title: "UX Lead",
    salary: 105000,
    yearsExp: 6,
  },
  {
    id: "3",
    name: "Amy Pond",
    department: "Engineering",
    title: "DevOps Eng.",
    salary: 115000,
    yearsExp: 5,
  },
  {
    id: "4",
    name: "Bruce Banner",
    department: "Data",
    title: "Data Scientist",
    salary: 130000,
    yearsExp: 10,
  },
  {
    id: "5",
    name: "Natasha Romanova",
    department: "Security",
    title: "Sec. Analyst",
    salary: 125000,
    yearsExp: 9,
  },
  {
    id: "6",
    name: "Peter Parker",
    department: "Engineering",
    title: "Junior Dev",
    salary: 80000,
    yearsExp: 2,
  },
];

export const SampleOrderColumns: TableColumn<Order>[] = [
  { key: "orderId", header: "Order #", width: 90 },
  { key: "customer", header: "Customer", sortable: true, width: 140 },
  {
    key: "amount",
    header: "Amount",
    sortable: true,
    width: 90,
    align: "right",
  },
  { key: "status", header: "Status", width: 100 },
  { key: "date", header: "Date", sortable: true, width: 110 },
];

export const SampleOrders: Order[] = [
  {
    id: "1",
    orderId: "#10045",
    customer: "Alice Johnson",
    amount: 149.99,
    status: "Delivered",
    date: "2026-04-01",
  },
  {
    id: "2",
    orderId: "#10046",
    customer: "Bob Smith",
    amount: 89.5,
    status: "Shipped",
    date: "2026-04-03",
  },
  {
    id: "3",
    orderId: "#10047",
    customer: "Carol White",
    amount: 234.0,
    status: "Processing",
    date: "2026-04-05",
  },
  {
    id: "4",
    orderId: "#10048",
    customer: "David Brown",
    amount: 59.99,
    status: "Delivered",
    date: "2026-04-06",
  },
  {
    id: "5",
    orderId: "#10049",
    customer: "Eve Martinez",
    amount: 179.95,
    status: "Pending",
    date: "2026-04-08",
  },
  {
    id: "6",
    orderId: "#10050",
    customer: "Frank Lee",
    amount: 44.0,
    status: "Cancelled",
    date: "2026-04-09",
  },
];

export const SampleFinancialColumns: TableColumn<FinancialRow>[] = [
  { key: "quarter", header: "Quarter", width: 90 },
  {
    key: "revenue",
    header: "Revenue ($k)",
    sortable: true,
    width: 120,
    align: "right",
  },
  {
    key: "expenses",
    header: "Expenses ($k)",
    sortable: true,
    width: 130,
    align: "right",
  },
  {
    key: "profit",
    header: "Profit ($k)",
    sortable: true,
    width: 110,
    align: "right",
  },
  {
    key: "margin",
    header: "Margin %",
    sortable: true,
    width: 100,
    align: "right",
  },
];

export const SampleFinancialRows: FinancialRow[] = [
  {
    id: "1",
    quarter: "Q1 2025",
    revenue: 1240,
    expenses: 890,
    profit: 350,
    margin: 28.2,
  },
  {
    id: "2",
    quarter: "Q2 2025",
    revenue: 1380,
    expenses: 940,
    profit: 440,
    margin: 31.9,
  },
  {
    id: "3",
    quarter: "Q3 2025",
    revenue: 1520,
    expenses: 1010,
    profit: 510,
    margin: 33.6,
  },
  {
    id: "4",
    quarter: "Q4 2025",
    revenue: 1750,
    expenses: 1150,
    profit: 600,
    margin: 34.3,
  },
  {
    id: "5",
    quarter: "Q1 2026",
    revenue: 1820,
    expenses: 1200,
    profit: 620,
    margin: 34.1,
  },
];

export const SampleTasks: Task[] = [
  {
    id: "1",
    title: "Design mockups",
    assignee: "Grace Kim",
    priority: "High",
    due: "2026-04-12",
    done: true,
  },
  {
    id: "2",
    title: "Write API docs",
    assignee: "Bob Smith",
    priority: "Medium",
    due: "2026-04-15",
    done: false,
  },
  {
    id: "3",
    title: "Fix login bug",
    assignee: "Alice Johnson",
    priority: "Critical",
    due: "2026-04-11",
    done: false,
  },
  {
    id: "4",
    title: "Setup CI/CD",
    assignee: "Frank Lee",
    priority: "High",
    due: "2026-04-18",
    done: false,
  },
  {
    id: "5",
    title: "User testing",
    assignee: "Carol White",
    priority: "Medium",
    due: "2026-04-20",
    done: false,
  },
  {
    id: "6",
    title: "Update deps",
    assignee: "David Brown",
    priority: "Low",
    due: "2026-04-25",
    done: true,
  },
];
