import { API_ENDPOINTS } from "../../../api/apiEndpoints";
import { axiosInstance } from "../../../api/axiosInstance";


const AddPatientService = {
  async createPatient(patientData) {
    return await axiosInstance.post(
      API_ENDPOINTS.PATIENTS.CREATE,
      patientData
    );
  },
};

export default AddPatientService;