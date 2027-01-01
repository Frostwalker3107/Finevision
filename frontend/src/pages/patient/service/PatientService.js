import {
  axiosInstance,
  API_ENDPOINTS,
} from "../../../api";

const PatientService = {
  // Fetch patient records with optional filters
  async getPatientData(filters = {}) {
    return await axiosInstance.get(
      API_ENDPOINTS.PATIENTS.GET_ALL,
      {
        params: filters,
      }
    );
  },

  // Fetch dropdown options for patient filters
  async getPatientFilters() {
    return await axiosInstance.get(
      API_ENDPOINTS.PATIENTS.Filters
    );
  },
};

export default PatientService;