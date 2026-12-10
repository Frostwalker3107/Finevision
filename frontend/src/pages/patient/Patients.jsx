import React, { useEffect, useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";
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
  if (value instanceof Date) return isValid(value) ? value : null;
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
  const [appliedFilters, setAppliedFilters] = useState({ ...INITIAL_FILTERS });
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const filterOptions = useMemo(() => {
    const list = patients || [];
    return {
      patientNames: [
        ...new Set(list.map((p) => p.patientName).filter(Boolean)),
      ],
      genders: [...new Set(list.map((p) => p.gender).filter(Boolean))],
      bloodGroups: [...new Set(list.map((p) => p.bloodGroup).filter(Boolean))],
    };
  }, [patients]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value ?? (field.endsWith("Date") ? null : ""),
    }));
  };

  const handleSearch = () => {
    if (
      filters.fromDate &&
      filters.toDate &&
      startOfDay(filters.fromDate) > startOfDay(filters.toDate)
    )
      return;
    setAppliedFilters({ ...filters });
  };

  const handleClear = () => {
    setFilters({ ...INITIAL_FILTERS });
    setAppliedFilters({ ...INITIAL_FILTERS });
  };

  const hasActiveFilters = Object.values(filters).some(
    (v) => v !== null && v !== "",
  );
  const hasAppliedFilters = Object.values(appliedFilters).some(
    (v) => v !== null && v !== "",
  );

  const filteredPatients = useMemo(
    () =>
      (patients || []).filter((patient) => {
        const name = (patient.patientName || "").toLowerCase();
        const gender = (patient.gender || "").toLowerCase();
        const blood = (patient.bloodGroup || "").toLowerCase();
        const visitDate = parsePatientDate(patient.lastVisitDate);
        return (
          name.includes((appliedFilters.patientName || "").toLowerCase()) &&
          gender.includes((appliedFilters.gender || "").toLowerCase()) &&
          blood.includes((appliedFilters.bloodGroup || "").toLowerCase()) &&
          (!appliedFilters.fromDate ||
            (visitDate && visitDate >= startOfDay(appliedFilters.fromDate))) &&
          (!appliedFilters.toDate ||
            (visitDate && visitDate <= endOfDay(appliedFilters.toDate)))
        );
      }),
    [patients, appliedFilters],
  );

  const handleCreatePatient = async (payload) => {
    const response = await createPatient({
      ...payload,
      bloodGroup: payload.bloodGroup || "",
      lastVisitDate: payload.lastVisitDate || "",
    });
    if (!response?.success)
      throw new Error(response?.message || "Unable to create patient.");
    setFilters({ ...INITIAL_FILTERS });
    setAppliedFilters({ ...INITIAL_FILTERS });
    return response;
  };

  if (loading && (!patients || patients.length === 0))
    return <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, color: "text.secondary" }}>Loading patients...</Box>;
  if (error)
    return <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, color: "error.main" }}>Unable to load patients. Please try again.</Box>;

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
