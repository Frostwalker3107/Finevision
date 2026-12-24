import { useState, useCallback } from "react";
import PatientService from "../service/PatientService";

const usePatient = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all patients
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

  // Create patient
  const createPatient = useCallback(async (patientData) => {
    try {
      setLoading(true);
      setError(null);

      const result = await PatientService.createPatient(patientData);

      if (!result?.success) {
        throw new Error(
          result?.message || "Unable to create patient."
        );
      }

      setPatients((previousPatients) => {
        const alreadyExists = previousPatients.some(
          (patient) =>
            String(patient.srNo) === String(result.data.srNo)
        );

        if (alreadyExists) {
          return previousPatients.map((patient) =>
            String(patient.srNo) === String(result.data.srNo)
              ? result.data
              : patient
          );
        }

        return [...previousPatients, result.data];
      });

      return result;
    } catch (err) {
      setError(err.message || "Unable to create patient.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update patient
  const updatePatient = useCallback(async (srNo, patientData) => {
    try {
      setLoading(true);
      setError(null);

      const result = await PatientService.updatePatient(
        srNo,
        patientData
      );

      if (!result?.success) {
        throw new Error(
          result?.message || "Unable to update patient."
        );
      }

      setPatients((previousPatients) =>
        previousPatients.map((patient) =>
          String(patient.srNo) === String(srNo)
            ? result.data
            : patient
        )
      );

      return result;
    } catch (err) {
      setError(err.message || "Unable to update patient.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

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