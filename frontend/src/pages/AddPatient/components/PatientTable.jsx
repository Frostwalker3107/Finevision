import { useMemo } from "react";
import {
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";
import { useNavigate } from "react-router-dom";

import { PATIENT_TABLE_CONFIG } from "../constants/AddPatientConstants";
import { getMrtColumns } from "../../../utils/tableColumnMapper";

const PatientTable = ({ patients = [] }) => {
  const navigate = useNavigate();

  const columns = useMemo(
    () => getMrtColumns(PATIENT_TABLE_CONFIG),
    []
  );

  const table = useMaterialReactTable({
    columns,
    data: patients,

    enableSorting: true,
    enablePagination: true,
    enableColumnActions: true,

    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 10,
      },
    },

    muiTableBodyCellProps: ({ row }) => ({
      onClick: () => {
        navigate(`/patients/${row.original.patientId}/personal-info`);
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

export default PatientTable;