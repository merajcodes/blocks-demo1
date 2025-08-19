import { ColumnDef } from '@tanstack/react-table';
import { DemoProductItem } from 'features/DemoProduct/types/DemoProduct.types';
import { DataTableColumnHeader } from 'components/blocks/data-table/data-table-column-header';

export const createDemoProductColumns = (): ColumnDef<DemoProductItem>[] => [
  {
    accessorKey: 'Name',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />,
    cell: ({ row }) => <div className="font-medium">{row.getValue('Name')}</div>,
    enableSorting: true,
  },
  {
    accessorKey: 'Price',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Price" />,
    cell: ({ row }) => {
      const value = Number(row.getValue('Price'));
      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(value);
      return <div className="font-medium">{formatted}</div>;
    },
    enableSorting: true,
  },
  {
    accessorKey: 'Stock',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Stock" />,
    cell: ({ row }) => {
      const value = Number(row.getValue('Stock'));
      return <div className="font-medium">{value}</div>;
    },
    enableSorting: true,
  },
  {
    accessorKey: 'CreatedDate',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Created Date" />,
    cell: ({ row }) => {
      const date = new Date(row.getValue('CreatedDate'));
      return <div>{date.toLocaleDateString()}</div>;
    },
    enableSorting: true,
  },
];


