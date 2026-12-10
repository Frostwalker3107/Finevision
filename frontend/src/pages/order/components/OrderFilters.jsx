
import React from "react";
import {
  Autocomplete,
  Box,
  Button,
  TextField,
  Tooltip,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import AddIcon from "@mui/icons-material/Add";

import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const OrderFilters = ({
  filters,
  filterOptions,
  onFilterChange,
  onSearch,
  onClear,
  onCreateOrder,
  hasActiveFilters,
  hasAppliedFilters,
}) => {
  const fieldSx = {
    minWidth: 150,
    flex: "1 1 150px",
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 1.5,
        width: "100%",
      }}
    >
      {/* Patient Name */}
      <Autocomplete
        size="small"
        options={filterOptions.patientNames || []}
        value={filters.patientName || null}
        onChange={(_, value) =>
          onFilterChange("patientName", value || "")
        }
        onInputChange={(_, value, reason) => {
          if (reason === "input") {
            onFilterChange("patientName", value);
          }
        }}
        freeSolo
        sx={fieldSx}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Patient Name"
          />
        )}
      />

      {/* Lens Type */}
      <Autocomplete
        size="small"
        options={filterOptions.lensTypes || []}
        value={filters.lensType || null}
        onChange={(_, value) =>
          onFilterChange("lensType", value || "")
        }
        onInputChange={(_, value, reason) => {
          if (reason === "input") {
            onFilterChange("lensType", value);
          }
        }}
        freeSolo
        sx={fieldSx}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Lens Type"
          />
        )}
      />

      {/* From Date */}
      <DatePicker
        label="From Date"
        value={filters.fromDate}
        onChange={(value) =>
          onFilterChange("fromDate", value)
        }
        slotProps={{
          textField: {
            size: "small",
            sx: fieldSx,
          },
        }}
      />

      {/* To Date */}
      <DatePicker
        label="To Date"
        value={filters.toDate}
        onChange={(value) =>
          onFilterChange("toDate", value)
        }
        minDate={filters.fromDate || undefined}
        slotProps={{
          textField: {
            size: "small",
            sx: fieldSx,
          },
        }}
      />

      {/* Search */}
      <Button
        variant="contained"
        startIcon={<SearchIcon />}
        onClick={onSearch}
        sx={{
          minHeight: 40,
          minWidth: 105,
          textTransform: "none",
          whiteSpace: "nowrap",
        }}
      >
        Search
      </Button>

      {/* Clear */}
      <Button
        variant="outlined"
        startIcon={<ClearIcon />}
        onClick={onClear}
        disabled={!hasActiveFilters && !hasAppliedFilters}
        sx={{
          minHeight: 40,
          minWidth: 105,
          textTransform: "none",
          whiteSpace: "nowrap",
        }}
      >
        Clear
      </Button>

      {/* Create Order */}
      <Tooltip title="Create Order">
        <Button
          variant="contained"
          onClick={onCreateOrder}
          aria-label="Create Order"
          sx={{
            minWidth: 45,
            width: 45,
            height: 45,
            p: 0,
            flexShrink: 0,
          }}
        >
          <AddIcon fontSize="medium" />
        </Button>
      </Tooltip>
    </Box>
  );
};

export default OrderFilters;
