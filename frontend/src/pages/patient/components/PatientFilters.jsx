import React from "react";
import { Autocomplete, Box, Button, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { startOfDay } from "date-fns";
import { COLORS } from "../constants/PatientConstants";

const PatientFilters = ({
  filters,
  filterOptions,
  onFilterChange,
  onSearch,
  onClear,
  hasActiveFilters,
  hasAppliedFilters,
  onAddPatient,
}) => {
  const invalidDateRange =
    filters.fromDate &&
    filters.toDate &&
    startOfDay(filters.fromDate) > startOfDay(filters.toDate);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        width: "100%",
        flexWrap: "nowrap",
      }}
    >
      <Autocomplete
        freeSolo
        options={filterOptions.patientNames}
        value={filters.patientName || null}
        inputValue={filters.patientName}
        onChange={(_, value) => onFilterChange("patientName", value)}
        onInputChange={(_, value) => onFilterChange("patientName", value)}
        ListboxProps={{
          sx: {
            maxHeight: "200px",
            overflowY: "auto",
            "&::-webkit-scrollbar": { width: "6px" },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#bdbdbd",
              borderRadius: "10px",
            },
          },
        }}
        sx={{ flex: 1.2, minWidth: 0 }}
        renderInput={(params) => (
          <TextField {...params} label="Patient Name" size="small" />
        )}
      />

      <Autocomplete
        freeSolo
        options={filterOptions.genders}
        value={filters.gender || null}
        inputValue={filters.gender}
        onChange={(_, value) => onFilterChange("gender", value)}
        onInputChange={(_, value) => onFilterChange("gender", value)}
        sx={{ flex: 0.8, minWidth: 0 }}
        renderInput={(params) => (
          <TextField {...params} label="Gender" size="small" />
        )}
      />

      <Autocomplete
        freeSolo
        options={filterOptions.bloodGroups}
        value={filters.bloodGroup || null}
        inputValue={filters.bloodGroup}
        onChange={(_, value) => onFilterChange("bloodGroup", value)}
        onInputChange={(_, value) => onFilterChange("bloodGroup", value)}
        sx={{ flex: 0.8, minWidth: 0 }}
        renderInput={(params) => (
          <TextField {...params} label="Blood Group" size="small" />
        )}
      />

      <DatePicker
        label="From Date"
        format="dd-MM-yyyy"
        value={filters.fromDate}
        onChange={(value) => onFilterChange("fromDate", value)}
        maxDate={filters.toDate || undefined}
        slotProps={{ textField: { size: "small", fullWidth: true } }}
        sx={{ flex: 0.9, minWidth: 0 }}
      />

      <DatePicker
        label="To Date"
        format="dd-MM-yyyy"
        value={filters.toDate}
        onChange={(value) => onFilterChange("toDate", value)}
        minDate={filters.fromDate || undefined}
        slotProps={{ textField: { size: "small", fullWidth: true } }}
        sx={{ flex: 0.9, minWidth: 0 }}
      />

      <Button
        variant="contained"
        startIcon={<SearchIcon />}
        onClick={onSearch}
        disabled={Boolean(invalidDateRange)}
        sx={{
          height: "40px",
          minWidth: "105px",
          flexShrink: 0,
          backgroundColor: COLORS.navy,
          color: "#FFFFFF",
          textTransform: "none",
          boxShadow: "none",
          "&:hover": {
            backgroundColor: "#35336D",
            boxShadow: "none",
          },
        }}
      >
        Search
      </Button>

      <Button
        variant="outlined"
        startIcon={<ClearIcon />}
        onClick={onClear}
        disabled={!hasActiveFilters && !hasAppliedFilters}
        sx={{
          height: "40px",
          minWidth: "85px",
          flexShrink: 0,
          color: COLORS.navy,
          borderColor: COLORS.navy,
          textTransform: "none",
        }}
      >
        Clear
      </Button>

      <Button
        variant="contained"
        onClick={onAddPatient}
        sx={{
          width: "45px",
          height: "45px",
          minWidth: "45px",
          flexShrink: 0,
          backgroundColor: COLORS.blue,
          color: COLORS.navy,
          fontSize: "28px",
          fontWeight: "bold",
          borderRadius: "8px",
          padding: 0,
          boxShadow: "none",
          "&:hover": {
            backgroundColor: "#489bc5",
            boxShadow: "none",
          },
        }}
      >
        +
      </Button>
    </Box>
  );
};

export default PatientFilters;
