import { useCallback, useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";

import PatientTable from "./components/PatientTable";
import PatientFilters from "./components/PatientFilters";
import usePatient from "./hooks/usePatient";

import { INITIAL_FILTERS } from "./constants/PatientConstants";

const Patients = () => {
  const navigate = useNavigate();

  const {
    patients,
    filterOptions,
    loading,
    fetchPatients,
    fetchPatientFilters,
  } = usePatient();

  const [filters, setFilters] = useState({ ...INITIAL_FILTERS });

  useEffect(() => {
    fetchPatientFilters();
  }, [fetchPatientFilters]);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [key]: value,
    }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters({ ...INITIAL_FILTERS });
  }, []);

  const handleAddPatient = useCallback(() => {
    navigate("/patients/add");
  }, [navigate]);

  const getAppliedFilters = useCallback(() => ({
    patientName: filters.patientName,
    gender: filters.gender,
    fromDate: filters.fromDate
      ? format(filters.fromDate, "yyyy-MM-dd")
      : null,
    toDate: filters.toDate
      ? format(filters.toDate, "yyyy-MM-dd")
      : null,
  }), [filters]);

  useEffect(() => {
    fetchPatients(getAppliedFilters());
  }, [fetchPatients, getAppliedFilters]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        px: 2,
        py: 1.5,
        width: "100%",
        minWidth: 0,
      }}
    >
      <Stack
        direction="row"
        spacing={2}
        useFlexGap
        flexWrap="wrap"
        alignItems="center"
        justifyContent="space-between"
      >
        <PatientFilters
          filterOptions={filterOptions}
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />

        <Button
          variant="contained"
          onClick={handleAddPatient}
        >
          Add Patient
        </Button>
      </Stack>

      {loading && patients.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: 200,
          }}
        >
          <CircularProgress size={28} />
        </Box>
      ) : (
        <PatientTable patients={patients} />
      )}
    </Box>
  );
};

export default Patients;