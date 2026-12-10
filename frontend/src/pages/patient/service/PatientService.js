
export const response = {
  success: true,
  message: "Patients data fetched",
  data: [
    {
      srNo: "1",
      patientName: "Arnav Sohani",
      age: "22",
      gender: "Male",
      lastVisitDate: "08-10-2026",
      mobileNo: "8767290369",
      emailId: "arnav.sohani14@gmail.com",
      bloodGroup: "B+",
    },
    {
      srNo: "2",
      patientName: "Aaron Mistri",
      age: "67",
      gender: "Male",
      lastVisitDate: "08-10-2026",
      mobileNo: "0000000000",
      emailId: "abc@gmail.com",
      bloodGroup: "Z+",
    },
    {
      srNo: "3",
      patientName: "Kaushik Patwardhan",
      age: "23",
      gender: "Male",
      lastVisitDate: "09-09-2026",
      mobileNo: "8600140470",
      emailId: "kaushikap3001@gmail.com",
      bloodGroup: "O+",
    },
    {
      srNo: "4",
      patientName: "Sandeep Sohani",
      age: "53",
      gender: "Male",
      lastVisitDate: "05-10-2026",
      mobileNo: "9881008810",
      emailId: "sandeep.sohani25@gmail.com",
      bloodGroup: "B+",
    },
    {
      srNo: "5",
      patientName: "Prajakta Sohani",
      age: "49",
      gender: "Female",
      lastVisitDate: "05-07-2025",
      mobileNo: "9881132737",
      emailId: "sprajj4477@gmail.com",
      bloodGroup: "A+",
    },
  ],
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
