import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";

const OrdersTable = ({ orders = [] }) => {
  const navigate = useNavigate();

  const columns = useMemo(
    () => [
      {
        accessorKey: "patientName",
        header: "Name",
        size: 300,
        minSize: 100,
      },
      {
        accessorKey: "lensType",
        header: "Lens Type",
        size: 200,
        minSize: 100,
      },
      {
        accessorKey: "quantity",
        header: "Quantity",
        size: 150,
        minSize: 100,
      },
      {
        accessorKey: "orderDate",
        header: "OrderDate",
        size: 200,
        minSize: 100,
      },
    ],
    [],
  );

  const table = useMaterialReactTable({
    columns,
    data: orders,

    enableColumnFilters: false,
    layoutMode: "grid",

    muiTablePaperProps: {
      sx: {
        width: "100%",
        boxShadow: "none",
      },
    },

    muiTableContainerProps: {
      sx: {
        width: "100%",
        overflowX: "hidden",
      },
    },

    muiTableBodyRowProps: ({ row }) => ({
      onClick: () => {
        navigate(`/orders/${row.original.srNo}`);
      },
      sx: {
        cursor: "pointer",
        "&:hover": {
          backgroundColor: "action.hover",
        },
      },
    }),
  });

  return <MaterialReactTable table={table} />;
};

export default OrdersTable;
