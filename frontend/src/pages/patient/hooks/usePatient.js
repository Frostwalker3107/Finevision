import { useState, useCallback } from "react";

import PatientService from "../service/PatientService";
import { alertToast } from "../../../components/common/toast/alertToast";

const INITIAL_FILTER_OPTIONS = {
  patientName: [],
  gender: [],
  BloodGroup: [],
};

const usePatient = () => {
  const [patients, setPatients] = useState([]);
  const [filterOptions, setFilterOptions] = useState(
    INITIAL_FILTER_OPTIONS
  );

  const [loading, setLoading] = useState(false);
  const [filterLoading, setFilterLoading] = useState(false);

  // Fetch patient records
  const fetchPatients = useCallback(async (filters = {}) => {
    try {
      setLoading(true);

      const response = await PatientService.getPatientData(filters);

      setPatients(response.data.data ?? []);

      return response.data;
    } catch (error) {
      console.error("Failed to fetch patients:", error);

      alertToast.error(
        error.message || "Failed to fetch patients."
      );

      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch patient filter dropdown options
  const fetchPatientFilters = useCallback(async () => {
    try {
      setFilterLoading(true);

      const response = await PatientService.getPatientFilters();

      setFilterOptions(
        response.data.data ?? INITIAL_FILTER_OPTIONS
      );

      return response.data;
    } catch (error) {
      console.error("Failed to fetch patient filters:", error);

      alertToast.error(
        error.message || "Failed to fetch patient filter options."
      );

      return null;
    } finally {
      setFilterLoading(false);
    }
  }, []);

  return {
    patients,
    filterOptions,

    loading,
    filterLoading,

    fetchPatients,
    fetchPatientFilters,
  };
};

export default usePatient;