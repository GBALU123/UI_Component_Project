import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";

interface Person {
  id: number;
  name: string;
  age: number;
}

const meta: Meta<typeof DataTable<Person>> = {
  title: "Components/DataTable",
  component: DataTable,
};
export default meta;

const sampleData: Person[] = [
  { id: 1, name: "Balu", age: 25 },
  { id: 2, name: "Bob", age: 30 },
  { id: 3, name: "Alice", age: 22 },
];

export const Default: StoryObj<typeof DataTable<Person>> = {
  args: {
    data: sampleData,
    columns: [
      { key: "id", title: "ID", dataIndex: "id", sortable: true },
      { key: "name", title: "Name", dataIndex: "name", sortable: true },
      { key: "age", title: "Age", dataIndex: "age", sortable: true },
    ],
    selectable: true,
  },
};
