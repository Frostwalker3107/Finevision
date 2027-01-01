import { useState, useCallback } from "react";

import AddPatientService from "../service/AddPatientService";
import { alertToast } from "../../../components/common/toast/alertToast";

const useAddPatient = () => {
  const [loading, setLoading] = useState(false);

  const createPatient = useCallback(async (patientData) => {
    try {
      setLoading(true);

      const response = await AddPatientService.createPatient(
        patientData
      );

      alertToast.success(
        response.data.message || "Patient created successfully."
      );

      return response.data;
    } catch (error) {
      console.error("Failed to create patient:", error);

      alertToast.error(
        error.message || "Failed to create patient."
      );

      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    createPatient,
  };
};

export default useAddPatient;