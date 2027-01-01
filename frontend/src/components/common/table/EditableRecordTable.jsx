
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";

import SectionTitle from "../SectionTitle";

const EditableRecordTable = ({
  title,
  section,
  columns = [],
  rows = [],
  values = {},
  errors = {},
  onChange,
}) => {
  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      {title && <SectionTitle>{title}</SectionTitle>}

      <Table
        size="small"
        sx={{
          width: "100%",
          tableLayout: "fixed",
          borderCollapse: "collapse",

          "& .MuiTableCell-root": {
            border: 1,
            borderColor: "divider",
            padding: "4px 5px",
            fontSize: 11,
            textAlign: "center",
            minWidth: 0,
          },
        }}
      >
        <TableHead>
          <TableRow>
            {columns.map((column, index) => (
              <TableCell
                key={`${column}-${index}`}
                sx={{
                  fontWeight: 700,
                  backgroundColor: "action.hover",
                }}
              >
                {column}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.label}>
              <TableCell
                sx={{
                  fontWeight: 600,
                  textAlign: "left !important",
                  width: "30%",
                }}
              >
                {row.label}
              </TableCell>

              {row.fields.map((field) => {
                const fieldError = errors[`${section}.${field}`];

                return (
                  <TableCell key={field}>
                    <TextField
                      fullWidth
                      variant="outlined"
                      size="small"
                      value={values[section]?.[field] ?? ""}
                      error={Boolean(fieldError)}
                      helperText={fieldError || ""}
                      onChange={(event) =>
                        onChange(
                          section,
                          field,
                          event.target.value
                        )
                      }
                      inputProps={{
                        "aria-label": `${row.label} ${field}`,
                        style: {
                          fontSize: 11,
                          textAlign: "center",
                          padding: 3,
                        },
                      }}
                      sx={{
                        "& .MuiInputBase-root": {
                          fontSize: 11,
                        },
                        "& .MuiFormHelperText-root": {
                          fontSize: 9,
                          margin: 0,
                        },
                      }}
                    />
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};

export default EditableRecordTable;
