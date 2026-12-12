import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { parse, parseISO, isValid, startOfDay, endOfDay } from "date-fns";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

import PatientsTable from "./components/PatientTable";
import PatientFilters from "./components/PatientFilters";
import PatientRegistrationDialog from "./components/PatientRegistrationDialog";
import usePatient from "./hooks/usePatient";
import { INITIAL_FILTERS } from "./constants/PatientConstants";

const parsePatientDate = (value) => {
  if (!value) return null;

  if (value instanceof Date) {
    return isValid(value) ? value : null;
  }

  const raw = String(value).trim();

  for (const pattern of ["dd-MM-yyyy", "dd/MM/yyyy"]) {
    const parsed = parse(raw, pattern, new Date());

    if (isValid(parsed)) return parsed;
  }

  const iso = parseISO(raw);

  return isValid(iso) ? iso : null;
};

export default function Patients() {
  const { patients, loading, error, fetchPatients, createPatient } =
    usePatient();

  const [filters, setFilters] = useState({ ...INITIAL_FILTERS });
  const [appliedFilters, setAppliedFilters] = useState({
    ...INITIAL_FILTERS,
  });

  const [dialogOpen, setDialogOpen] = useState(false);
  const [filterError, setFilterError] = useState("");

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  // Filter dropdown options
  const filterOptions = useMemo(() => {
    const list = patients || [];

    return {
      patientNames: [
        ...new Set(list.map((patient) => patient.patientName).filter(Boolean)),
      ],
      genders: [
        ...new Set(list.map((patient) => patient.gender).filter(Boolean)),
      ],

      // Retained temporarily for compatibility with PatientFilters.
      // Blood group is no longer part of the redesigned patient record.
      bloodGroups: [],
    };
  }, [patients]);

  // Handle filter changes
  const handleFilterChange = (field, value) => {
    setFilters((previous) => ({
      ...previous,
      [field]: value ?? (field.endsWith("Date") ? null : ""),
    }));

    setFilterError("");
  };

  // Apply filters
  const handleSearch = () => {
    if (
      filters.fromDate &&
      filters.toDate &&
      startOfDay(filters.fromDate) > startOfDay(filters.toDate)
    ) {
      setFilterError("From date cannot be later than To date.");
      return;
    }

    setFilterError("");
    setAppliedFilters({ ...filters });
  };

  // Clear filters
  const handleClear = () => {
    setFilters({ ...INITIAL_FILTERS });
    setAppliedFilters({ ...INITIAL_FILTERS });
    setFilterError("");
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== null && value !== "",
  );

  const hasAppliedFilters = Object.values(appliedFilters).some(
    (value) => value !== null && value !== "",
  );

  // Filter patient records
  const filteredPatients = useMemo(() => {
    return (patients || []).filter((patient) => {
      const name = (patient.patientName || "").toLowerCase();
      const gender = (patient.gender || "").toLowerCase();

      // Use registrationDate instead of the removed lastVisitDate.
      const registrationDate = parsePatientDate(patient.registrationDate);

      const nameMatches = name.includes(
        (appliedFilters.patientName || "").toLowerCase(),
      );

      const genderMatches = gender.includes(
        (appliedFilters.gender || "").toLowerCase(),
      );

      const fromDateMatches =
        !appliedFilters.fromDate ||
        (registrationDate &&
          registrationDate >= startOfDay(appliedFilters.fromDate));

      const toDateMatches =
        !appliedFilters.toDate ||
        (registrationDate &&
          registrationDate <= endOfDay(appliedFilters.toDate));

      return nameMatches && genderMatches && fromDateMatches && toDateMatches;
    });
  }, [patients, appliedFilters]);

  // Create patient
  const handleCreatePatient = async (payload) => {
    const result = await createPatient(payload);

    if (!result?.success) {
      throw new Error(result?.message || "Unable to create patient.");
    }

    setFilters({ ...INITIAL_FILTERS });
    setAppliedFilters({ ...INITIAL_FILTERS });
    setFilterError("");

    return result;
  };

  // Loading state
  if (loading && (!patients || patients.length === 0)) {
    return (
      <Box
        sx={{
          p: { xs: 2, sm: 3, md: 4 },
          color: "text.secondary",
        }}
      >
        Loading patients...
      </Box>
    );
  }

  // Error state
  if (error && (!patients || patients.length === 0)) {
    return (
      <Box
        sx={{
          p: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Typography color="error.main" mb={2}>
          Unable to load patients. {error}
        </Typography>

        <Button variant="outlined" onClick={fetchPatients} disabled={loading}>
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: { xs: 2, md: 3 },
          p: { xs: 2, sm: 3, md: 4 },
          width: "100%",
          minWidth: 0,
        }}
      >
        <PatientFilters
          filters={filters}
          filterOptions={filterOptions}
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          onClear={handleClear}
          hasActiveFilters={hasActiveFilters}
          hasAppliedFilters={hasAppliedFilters}
          onAddPatient={() => setDialogOpen(true)}
        />

        {filterError && (
          <Typography color="error.main" variant="body2">
            {filterError}
          </Typography>
        )}

        <Typography variant="body2" color="text.secondary">
          Showing {filteredPatients.length} of {patients?.length ?? 0} patients
        </Typography>

        <PatientsTable patients={filteredPatients} />

        <PatientRegistrationDialog
          open={dialogOpen}
          mode="create"
          onClose={() => setDialogOpen(false)}
          onSave={handleCreatePatient}
        />
      </Box>
    </LocalizationProvider>
  );
}
