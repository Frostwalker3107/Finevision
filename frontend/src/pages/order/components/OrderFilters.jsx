import React from "react";
import {
  Autocomplete,
  Box,
  Button,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const OrderFilters = ({
  filters,
  filterOptions,
  onFilterChange,
  onSearch,
  onClear,
  hasActiveFilters,
  hasAppliedFilters,
}) => {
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
      <Autocomplete
        size="small"
        options={filterOptions.patientNames || []}
        value={filters.patientName || null}
        onChange={(_, value) => onFilterChange("patientName", value || "")}
        onInputChange={(_, value, reason) => {
          if (reason === "input") onFilterChange("patientName", value);
        }}
        freeSolo
        sx={{ minWidth: 150, flex: "1 1 150px" }}
        renderInput={(params) => <TextField {...params} label="Patient Name" />}
      />

      <Autocomplete
        size="small"
        options={filterOptions.lensTypes || []}
        value={filters.lensType || null}
        onChange={(_, value) => onFilterChange("lensType", value || "")}
        onInputChange={(_, value, reason) => {
          if (reason === "input") onFilterChange("lensType", value);
        }}
        freeSolo
        sx={{ minWidth: 100, flex: "1 1 100px" }}
        renderInput={(params) => <TextField {...params} label="Lens Type" />}
      />

      <DatePicker
        label="From Date"
        value={filters.fromDate}
        onChange={(value) => onFilterChange("fromDate", value)}
        slotProps={{
          textField: {
            size: "small",
            sx: { minWidth: 125, flex: "1 1 125px" },
          },
        }}
      />

      <DatePicker
        label="To Date"
        value={filters.toDate}
        onChange={(value) => onFilterChange("toDate", value)}
        minDate={filters.fromDate || undefined}
        slotProps={{
          textField: {
            size: "small",
            sx: { minWidth: 125, flex: "1 1 125px" },
          },
        }}
      />

      <Button
        variant="contained"
        startIcon={<SearchIcon />}
        onClick={onSearch}
        sx={{ minHeight: 40, textTransform: "none" }}
      >
        Search
      </Button>

      <Button
        variant="outlined"
        startIcon={<ClearIcon />}
        onClick={onClear}
        disabled={!hasActiveFilters && !hasAppliedFilters}
        sx={{ minHeight: 40, textTransform: "none" }}
      >
        Clear
      </Button>
    </Box>
  );
};

export default OrderFilters;
