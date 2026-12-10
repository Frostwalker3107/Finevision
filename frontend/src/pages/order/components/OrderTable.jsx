import React, { useMemo } from "react";
import { MaterialReactTable, useMaterialReactTable } from "material-react-table";

const OrdersTable = ({ orders = [] }) => {
  const columns = useMemo(
    () => [
      {
        accessorKey: "patientName",
        header: "Name",
        size: 300,
      },
      {
        accessorKey: "lensType",
        header: "Lens Type",
        size: 250,
      },
      {
        accessorKey: "orderDate",
        header: "Order Date",
        size: 200,
      },
    ],
    [],
  );

  const table = useMaterialReactTable({
    columns,
    data: orders,
    enableColumnFilters: false,
  });

  return <MaterialReactTable table={table} />;
};

export default OrdersTable;
