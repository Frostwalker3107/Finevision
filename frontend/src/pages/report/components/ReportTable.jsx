
import React, { useState } from "react";

import {
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  CircularProgress,
} from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { useTheme } from "@mui/material/styles";

import {
  REPORTS_DEFAULT_PAGE_SIZE,
} from "../constants/ReportConstants";

const ReportTable = ({
  reports = [],
  loading = false,
}) => {
  const theme = useTheme();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(
    REPORTS_DEFAULT_PAGE_SIZE
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedReports = reports.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const emptyRows = Math.max(
    0,
    rowsPerPage - paginatedReports.length
  );

  const cellStyle = {
    border: `1px solid ${theme.palette.divider}`,
    padding: "12px 10px",
    fontSize: "12px",
    color: theme.palette.text.primary,
    textAlign: "center",
  };

  const headerStyle = {
    ...cellStyle,
    fontWeight: 700,
    backgroundColor: theme.palette.action.hover,
    height: "42px",
  };

  return (
    <Box sx={{ width: "100%" }}>
      <TableContainer
        component={Paper}
        elevation={1}
        sx={{
          width: "100%",
          borderRadius: "0px",
          border: `1px solid ${theme.palette.divider}`,
          overflowX: "auto",
        }}
      >
        <Table
          size="small"
          aria-label="Reports table"
          sx={{
            tableLayout: "fixed",
            minWidth: "650px",
            borderCollapse: "collapse",
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell sx={{ ...headerStyle, width: "25%" }}>
                Patient Name
              </TableCell>

              <TableCell sx={{ ...headerStyle, width: "25%" }}>
                Report Type
              </TableCell>

              <TableCell sx={{ ...headerStyle, width: "25%" }}>
                Report Generation Date
              </TableCell>

              <TableCell sx={{ ...headerStyle, width: "25%" }}>
                View
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  sx={{
                    ...cellStyle,
                    height: "170px",
                  }}
                >
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : reports.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  sx={{
                    ...cellStyle,
                    height: "170px",
                  }}
                >
                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    No reports available
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              <>
                {paginatedReports.map((report) => (
                  <TableRow
                    key={report.srNo}
                    hover
                    sx={{
                      "&:hover": {
                        backgroundColor: theme.palette.action.hover,
                      },
                    }}
                  >
                    <TableCell sx={cellStyle}>
                      {report.patientName}
                    </TableCell>

                    <TableCell sx={cellStyle}>
                      {report.reportType}
                    </TableCell>

                    <TableCell sx={cellStyle}>
                      {report.reportGenerationDate}
                    </TableCell>

                    <TableCell sx={cellStyle}>
                      <IconButton
                        size="small"
                        aria-label={`View report for ${report.patientName}`}
                        sx={{
                          color: theme.palette.text.primary,
                          padding: "3px",
                        }}
                      >
                        <VisibilityOutlinedIcon fontSize="medium" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}

                {Array.from({ length: emptyRows }).map((_, index) => (
                  <TableRow key={`empty-${index}`}>
                    <TableCell sx={cellStyle} height="42px" />
                    <TableCell sx={cellStyle} />
                    <TableCell sx={cellStyle} />
                    <TableCell sx={cellStyle} />
                  </TableRow>
                ))}
              </>
            )}
          </TableBody>

          <TableFooter>
            <TableRow>
              <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                colSpan={4}
                count={reports.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{
                  border: "none",
                  "& .MuiTablePagination-toolbar": {
                    minHeight: "42px",
                  },
                }}
              />
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ReportTable;
