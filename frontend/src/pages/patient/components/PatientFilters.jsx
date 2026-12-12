import React from "react";
import { useTheme } from "@mui/material/styles";

import { Autocomplete, Box, Button, TextField } from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { startOfDay } from "date-fns";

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
  const theme = useTheme();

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
        flexWrap: "wrap",
      }}
    >
      {/* Patient Name */}
      <Autocomplete
        freeSolo
        options={filterOptions.patientNames || []}
        value={filters.patientName || null}
        inputValue={filters.patientName || ""}
        onChange={(_, value) => onFilterChange("patientName", value)}
        onInputChange={(_, value) => onFilterChange("patientName", value)}
        ListboxProps={{
          sx: {
            maxHeight: "200px",
            overflowY: "auto",
            "&::-webkit-scrollbar": {
              width: "6px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: theme.palette.divider,
              borderRadius: "10px",
            },
          },
        }}
        sx={{
          flex: "1 1 210px",
          minWidth: { xs: "100%", sm: 190 },
        }}
        renderInput={(params) => (
          <TextField {...params} label="Patient Name" size="small" />
        )}
      />

      {/* Gender */}
      <Autocomplete
        freeSolo
        options={filterOptions.genders || []}
        value={filters.gender || null}
        inputValue={filters.gender || ""}
        onChange={(_, value) => onFilterChange("gender", value)}
        onInputChange={(_, value) => onFilterChange("gender", value)}
        sx={{
          flex: "1 1 135px",
          minWidth: { xs: "calc(50% - 8px)", sm: 135 },
        }}
        renderInput={(params) => (
          <TextField {...params} label="Gender" size="small" />
        )}
      />

      {/* Registration Date - From */}
      <DatePicker
        label="From Date"
        format="dd-MM-yyyy"
        value={filters.fromDate}
        onChange={(value) => onFilterChange("fromDate", value)}
        maxDate={filters.toDate || undefined}
        slotProps={{
          textField: {
            size: "small",
            fullWidth: true,
          },
        }}
        sx={{
          flex: "1 1 155px",
          minWidth: { xs: "calc(50% - 8px)", sm: 155 },
        }}
      />

      {/* Registration Date - To */}
      <DatePicker
        label="To Date"
        format="dd-MM-yyyy"
        value={filters.toDate}
        onChange={(value) => onFilterChange("toDate", value)}
        minDate={filters.fromDate || undefined}
        slotProps={{
          textField: {
            size: "small",
            fullWidth: true,
          },
        }}
        sx={{
          flex: "1 1 155px",
          minWidth: { xs: "calc(50% - 8px)", sm: 155 },
        }}
      />

      {/* Search */}
      <Button
        variant="contained"
        startIcon={<SearchIcon />}
        onClick={onSearch}
        disabled={Boolean(invalidDateRange)}
        sx={{
          height: "40px",
          minWidth: "105px",
          flexShrink: 0,
          backgroundColor: theme.palette.primary.main,
          color: theme.palette.primary.contrastText,
          textTransform: "none",
          boxShadow: "none",
          "&:hover": {
            backgroundColor: theme.palette.primary.dark,
            boxShadow: "none",
          },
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
          height: "40px",
          minWidth: "85px",
          flexShrink: 0,
          color: theme.palette.primary.main,
          borderColor: theme.palette.primary.main,
          textTransform: "none",
        }}
      >
        Clear
      </Button>

      {/* Add Patient */}
      <Button
        variant="contained"
        onClick={onAddPatient}
        aria-label="Add Patient"
        sx={{
          width: "45px",
          height: "45px",
          minWidth: "45px",
          flexShrink: 0,
          backgroundColor: theme.palette.primary.main,
          color: theme.palette.primary.contrastText,
          fontSize: "28px",
          fontWeight: "bold",
          borderRadius: 1,
          padding: 0,
          boxShadow: "none",
          "&:hover": {
            backgroundColor: theme.palette.primary.dark,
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
