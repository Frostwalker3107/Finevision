import {
  patientData,
  INITIAL_PATIENT,
} from "../../../data/PatientData";

export const response = {
  success: true,
  message: "Patients data fetched",
  data: patientData.map((patient) => ({ ...patient })),
};

// Convert registration API-style payload into the existing
// flat PatientData.js structure.
const normalizePatientPayload = (payload = {}) => {
  const {
    visionRecords = {},
    previousGlassPrescription = {},
    coverTest = {},
    arReadings = {},
    keratometry = {},
    slitLampExamination = {},
    subjectiveRefraction = {},
  } = payload;

  return {
    ...payload,

    // Personal information
    patientName: payload.patientName ?? payload.fullName ?? "",
    bloodGroup: payload.bloodGroup ?? "",
    mobileNo: payload.mobileNo ?? "",
    emailId: payload.emailId ?? "",
    history: payload.history ?? payload.medicalHistory ?? "",

    // Vision
    unaidedRight:
      payload.unaidedRight ?? visionRecords.unaidedRight ?? "",
    unaidedLeft:
      payload.unaidedLeft ?? visionRecords.unaidedLeft ?? "",
    aidedRight:
      payload.aidedRight ?? visionRecords.aidedRight ?? "",
    aidedLeft:
      payload.aidedLeft ?? visionRecords.aidedLeft ?? "",
    pinholeRight:
      payload.pinholeRight ?? visionRecords.pinholeRight ?? "",
    pinholeLeft:
      payload.pinholeLeft ?? visionRecords.pinholeLeft ?? "",

    // Previous Glass Prescription
    previousDistanceRight:
      payload.previousDistanceRight ??
      previousGlassPrescription.distanceRight ?? "",
    previousDistanceLeft:
      payload.previousDistanceLeft ??
      previousGlassPrescription.distanceLeft ?? "",
    previousNearRight:
      payload.previousNearRight ??
      previousGlassPrescription.nearRight ?? "",
    previousNearLeft:
      payload.previousNearLeft ??
      previousGlassPrescription.nearLeft ?? "",
    typeOfGlass:
      payload.typeOfGlass ??
      previousGlassPrescription.typeOfGlass ?? "",

    // Cover Test
    coverTestDistance:
      payload.coverTestDistance ?? coverTest.distance ?? "",
    coverTestNear:
      payload.coverTestNear ?? coverTest.near ?? "",

    // AR Reading
    arRightEye:
      payload.arRightEye ?? arReadings.rightEye ?? "",
    arLeftEye:
      payload.arLeftEye ?? arReadings.leftEye ?? "",
    ipd: payload.ipd ?? arReadings.ipd ?? "",

    // Keratometry
    keratometryK1Right:
      payload.keratometryK1Right ?? keratometry.k1Right ?? "",
    keratometryK1Left:
      payload.keratometryK1Left ?? keratometry.k1Left ?? "",
    keratometryK2Right:
      payload.keratometryK2Right ?? keratometry.k2Right ?? "",
    keratometryK2Left:
      payload.keratometryK2Left ?? keratometry.k2Left ?? "",

    // Slit Lamp Examination
    slitLampRightEye:
      payload.slitLampRightEye ??
      slitLampExamination.rightEye ?? "",
    slitLampLeftEye:
      payload.slitLampLeftEye ??
      slitLampExamination.leftEye ?? "",

    // Subjective Refraction
    subjectiveDistanceRight:
      payload.subjectiveDistanceRight ??
      subjectiveRefraction.distanceRight ?? "",
    subjectiveDistanceLeft:
      payload.subjectiveDistanceLeft ??
      subjectiveRefraction.distanceLeft ?? "",
    subjectiveNearRight:
      payload.subjectiveNearRight ??
      subjectiveRefraction.nearRight ?? "",
    subjectiveNearLeft:
      payload.subjectiveNearLeft ??
      subjectiveRefraction.nearLeft ?? "",
  };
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

    const normalizedPayload =
      normalizePatientPayload(patientPayload);

    const newPatient = {
      ...INITIAL_PATIENT,
      ...normalizedPayload,
      srNo: String(nextSrNo),
      patientId: String(nextSrNo),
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

    const normalizedPayload =
      normalizePatientPayload(patientPayload);

    const updatedPatient = {
      ...INITIAL_PATIENT,
      ...existingPatient,
      ...normalizedPayload,
      srNo: existingPatient.srNo,
      patientId: existingPatient.patientId,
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