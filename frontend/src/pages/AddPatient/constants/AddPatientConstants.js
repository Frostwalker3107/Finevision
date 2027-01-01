
const today = new Date();

const currentDate = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

export const INITIAL_ADD_PATIENT_VALUES = {
  // Patient Information
  fullName: "",
  registrationDate: currentDate,
  age: "",
  gender: "",
  bloodGroup: "",
  mobileNo: "",
  emailId: "",
  occupation: "",
  chiefComplaints: "",
  medicalHistory: "",

  // Vision Records
  visionRecords: {
    unaidedRightEye: "",
    unaidedLeftEye: "",
    aidedRightEye: "",
    aidedLeftEye: "",
    pinholeRightEye: "",
    pinholeLeftEye: "",
  },

  // Previous Glass Prescription
  previousGlassPrescription: {
    distanceRightEye: "",
    distanceLeftEye: "",
    nearRightEye: "",
    nearLeftEye: "",
    typeOfGlass: "",
  },

  // Cover Test
  coverTest: {
    distanceTestFindings: "",
    nearTestFindings: "",
  },

  // AR Readings
  arReadings: {
    rightEye: "",
    leftEye: "",
    ipd: "",
  },

  // Keratometry
  keratometry: {
    kOneRightEye: "",
    kOneLeftEye: "",
    kTwoRightEye: "",
    kTwoLeftEye: "",
  },

  // Slit Lamp Examination
  slitLampExamination: {
    rightEye: "",
    leftEye: "",
  },

  // Subjective Refraction
  subjectiveRefraction: {
    distanceRightEye: "",
    distanceLeftEye: "",
    nearRightEye: "",
    nearLeftEye: "",
  },

  // Recommendations
  recommendations: "",
};

export const PATIENT_FIELDS = [
  {
    name: "fullName",
    label: "Name",
    type: "text",
    required: true,
    maxLength: 255,
    width: 400,
  },
  {
    name: "age",
    label: "Age",
    type: "number",
    required: true,
    width: 80,
  },
  {
    name: "gender",
    label: "Sex",
    type: "select",
    required: true,
    width: 100,
    options: [
      { value: "MALE", label: "Male" },
      { value: "FEMALE", label: "Female" },
      { value: "OTHER", label: "Other" },
    ],
  },
  {
    name: "occupation",
    label: "Occupation",
    type: "text",
    maxLength: 127,
    width: 150,
  },
  {
    name: "mobileNo",
    label: "Mobile No",
    type: "number",
    required: true,
    width: 130,
  },
  {
    name: "emailId",
    label: "Email",
    type: "email",
    required: true,
    maxLength: 255,
    width: 250,
  },
  {
    name: "bloodGroup",
    label: "Blood Group",
    type: "select",
    required: true,
    width: 140,
    options: [
      { value: "A+", label: "A+" },
      { value: "A-", label: "A-" },
      { value: "B+", label: "B+" },
      { value: "B-", label: "B-" },
      { value: "AB+", label: "AB+" },
      { value: "AB-", label: "AB-" },
      { value: "O+", label: "O+" },
      { value: "O-", label: "O-" },
    ],
  },
];

export const CLINICAL_SECTIONS = [
  {
    title: "Vision",
    section: "visionRecords",
    columns: ["", "Right Eye", "Left Eye"],
    rows: [
      {
        label: "Unaided",
        fields: ["unaidedRightEye", "unaidedLeftEye"],
      },
      {
        label: "Aided",
        fields: ["aidedRightEye", "aidedLeftEye"],
      },
      {
        label: "Pinhole",
        fields: ["pinholeRightEye", "pinholeLeftEye"],
      },
    ],
  },
  {
    title: "Previous Glass Prescription",
    section: "previousGlassPrescription",
    columns: ["", "Right Eye", "Left Eye"],
    rows: [
      {
        label: "Distance",
        fields: ["distanceRightEye", "distanceLeftEye"],
      },
      {
        label: "Near",
        fields: ["nearRightEye", "nearLeftEye"],
      },
    ],
    extraField: {
      name: "typeOfGlass",
      label: "Type of Glass",
      type: "text",
    },
  },
  {
    title: "Cover Test",
    section: "coverTest",
    columns: ["Test", "Findings"],
    rows: [
      {
        label: "Distance",
        fields: ["distanceTestFindings"],
      },
      {
        label: "Near",
        fields: ["nearTestFindings"],
      },
    ],
  },
  {
    title: "AR Reading",
    section: "arReadings",
    columns: ["Test", "Reading"],
    rows: [
      {
        label: "Right Eye",
        fields: ["rightEye"],
      },
      {
        label: "Left Eye",
        fields: ["leftEye"],
      },
      {
        label: "IPD",
        fields: ["ipd"],
      },
    ],
  },
  {
    title: "Keratometry",
    section: "keratometry",
    columns: ["", "Right Eye", "Left Eye"],
    rows: [
      {
        label: "K1",
        fields: ["kOneRightEye", "kOneLeftEye"],
      },
      {
        label: "K2",
        fields: ["kTwoRightEye", "kTwoLeftEye"],
      },
    ],
  },
  {
    title: "Slit Lamp Examination",
    section: "slitLampExamination",
    columns: ["", "Right Eye", "Left Eye"],
    rows: [
      {
        label: "Findings",
        fields: ["rightEye", "leftEye"],
      },
    ],
  },
  {
    title: "Subjective Refraction",
    section: "subjectiveRefraction",
    columns: ["", "Right Eye", "Left Eye"],
    rows: [
      {
        label: "Distance",
        fields: ["distanceRightEye", "distanceLeftEye"],
      },
      {
        label: "Near",
        fields: ["nearRightEye", "nearLeftEye"],
      },
    ],
  },
];
