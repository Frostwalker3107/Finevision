
import { useState, useCallback } from "react";
import PatientService from "../service/PatientService";

const usePatient = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPatients = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await PatientService.getPatientData();

      if (!result?.success) {
        throw new Error(
          result?.message || "Failed to fetch patient data."
        );
      }

      setPatients(result.data ?? []);
      return result;
    } catch (err) {
      setError(err.message || "Failed to fetch patient data.");
      return {
        success: false,
        message: err.message,
        data: [],
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const createPatient = useCallback(
    async (patientData) => {
      const result = await PatientService.createPatient(patientData);

      if (!result?.success) {
        throw new Error(
          result?.message || "Unable to create patient."
        );
      }

      await fetchPatients();
      return result;
    },
    [fetchPatients]
  );

  const updatePatient = useCallback(
    async (srNo, patientData) => {
      const result = await PatientService.updatePatient(
        srNo,
        patientData
      );

      if (!result?.success) {
        throw new Error(
          result?.message || "Unable to update patient."
        );
      }

      await fetchPatients();
      return result;
    },
    [fetchPatients]
  );

  return {
    patients,
    loading,
    error,
    fetchPatients,
    createPatient,
    updatePatient,
  };
};

export default usePatient;
