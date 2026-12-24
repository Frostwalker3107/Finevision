import React, { useMemo } from "react";

import {
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";

import { useNavigate } from "react-router-dom";

const PatientTable = ({ patients = [] }) => {
  const navigate = useNavigate();

  const columns = useMemo(
    () => [
      {
        accessorKey: "srNo",
        header: "Sr No",
        size: 80,
      },
      {
        accessorKey: "patientName",
        header: "Patient Name",
        size: 200,
      },
      {
        accessorKey: "patientId",
        header: "Patient ID",
        size: 150,
        Cell: ({ cell, row }) => cell.getValue() || row.original.srNo || "—",
      },
      {
        accessorKey: "age",
        header: "Age",
        size: 80,
        Cell: ({ cell }) => cell.getValue() || "—",
      },
      {
        accessorKey: "gender",
        header: "Gender",
        size: 110,
        Cell: ({ cell }) => cell.getValue() || "—",
      },
      {
        accessorKey: "registrationDate",
        header: "Registration Date",
        size: 160,
        Cell: ({ cell }) => {
          const value = cell.getValue();

          if (!value) return "—";

          if (value instanceof Date) {
            return value.toLocaleDateString("en-GB");
          }

          const date = new Date(value);

          if (Number.isNaN(date.getTime())) {
            return value;
          }

          return date.toLocaleDateString("en-GB");
        },
      },
      {
        accessorKey: "occupation",
        header: "Occupation",
        size: 160,
        Cell: ({ cell }) => cell.getValue() || "—",
      },
      {
        accessorKey: "chiefComplaints",
        header: "Chief Complaints",
        size: 220,
        Cell: ({ cell }) => cell.getValue() || "—",
      },
    ],
    [],
  );

  const table = useMaterialReactTable({
    columns,
    data: patients,

    enableSorting: true,
    enablePagination: true,
    enableColumnActions: true,

    initialState: {
      columnVisibility: {
        patientId: false,
      },
      pagination: {
        pageIndex: 0,
        pageSize: 10,
      },
    },

    muiTableBodyRowProps: ({ row }) => ({
      onClick: () => {
        navigate(`/patients/${row.original.srNo}/personal-info`);
      },
      sx: {
        cursor: "pointer",
        "&:hover": {
          backgroundColor: "action.hover",
        },
      },
    }),

    muiTablePaperProps: {
      elevation: 0,
      sx: {
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
      },
    },

    muiTableContainerProps: {
      sx: {
        width: "100%",
        maxWidth: "100%",
        overflowX: "auto",
      },
    },
  });

  return (
    <div style={{ width: "100%", minWidth: 0 }}>
      <MaterialReactTable table={table} />
    </div>
  );
};

export default PatientTable;
