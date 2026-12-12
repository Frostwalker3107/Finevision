import { patientData } from "../../../data/PatientData";

export const response = {
  success: true,
  message: "Patients data fetched",
  data: [...patientData],
};

const PatientService = {
  async getPatientData() {
    return {
      ...response,
      data: response.data.map((patient) => ({ ...patient })),
    };
  },

  async getPatientById(srNo) {
    const patient = response.data.find(
      (item) => String(item.srNo) === String(srNo)
    );

    if (!patient) {
      return {
        success: false,
        message: "Patient not found.",
        data: null,
      };
    }

    return {
      success: true,
      message: "Patient fetched successfully.",
      data: { ...patient },
    };
  },

  async createPatient(patientPayload) {
    const nextSrNo =
      Math.max(
        0,
        ...response.data.map(
          (patient) => Number(patient.srNo) || 0
        )
      ) + 1;

    const newPatient = {
      ...patientPayload,
      srNo: String(nextSrNo),
      mobileNo:
        patientPayload.patientMobile ||
        patientPayload.mobileNo ||
        "",
    };

    response.data.push(newPatient);

    return {
      success: true,
      message: "Patient created successfully.",
      data: { ...newPatient },
    };
  },

  async updatePatient(srNo, patientPayload) {
    const patientIndex = response.data.findIndex(
      (patient) => String(patient.srNo) === String(srNo)
    );

    if (patientIndex === -1) {
      return {
        success: false,
        message: "Patient not found. Unable to update.",
        data: null,
      };
    }

    const existingPatient = response.data[patientIndex];

    const updatedPatient = {
      ...existingPatient,
      ...patientPayload,
      srNo: existingPatient.srNo,
      mobileNo:
        patientPayload.patientMobile ||
        patientPayload.mobileNo ||
        existingPatient.mobileNo ||
        "",
    };

    response.data[patientIndex] = updatedPatient;

    return {
      success: true,
      message: "Patient updated successfully.",
      data: { ...updatedPatient },
    };
  },
};

export default PatientService;
