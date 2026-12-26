
import React, { useMemo } from "react";
import { MaterialReactTable } from "material-react-table";
import { useNavigate } from "react-router-dom";

const PatientsPage = () => {
  const navigate = useNavigate();

  const data = [
    {
      id: 1,
      name: "John",
      lastName: "Doe",
      gender: "Male",
      mobileNo: "9876543210",
      emailId: "john.doe@gmail.com",
    },
    {
      id: 2,
      name: "Jane",
      lastName: "Smith",
      gender: "Female",
      mobileNo: "9876543211",
      emailId: "jane.smith@gmail.com",
    },
    {
      id: 3,
      name: "Robert",
      lastName: "Wilson",
      gender: "Male",
      mobileNo: "9876543212",
      emailId: "robert@gmail.com",
    },
  ];

  const columns = useMemo(
    () => [
      {
        accessorKey: "name",
        header: "Name",
      },
      {
        accessorKey: "lastName",
        header: "Last Name",
      },
      {
        accessorKey: "gender",
        header: "Gender",
      },
      {
        accessorKey: "mobileNo",
        header: "Mobile No",
      },
      {
        accessorKey: "emailId",
        header: "Email ID",
      },
    ],
    []
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Patients</h2>

      <MaterialReactTable
        columns={columns}
        data={data}
        enableColumnFilters
        enableSorting
        enableGlobalFilter
        enablePagination
        enableFullScreenToggle
        enableDensityToggle
        initialState={{
          density: "comfortable",
          showGlobalFilter: true,
        }}
        muiTableBodyRowProps={({ row }) => ({
          onClick: () => navigate(`/patients/${row.original.id}`),
          sx: {
            cursor: "pointer",
            "&:hover": {
              backgroundColor: "#f5f5f5",
            },
          },
        })}
      />
    </div>
  );
};

export default PatientsPage;
