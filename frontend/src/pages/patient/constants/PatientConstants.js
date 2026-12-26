// VT Centre patient registration form configuration.
// Update labels, options, required fields, and row layouts here.

export const COLORS = {
  // Brand colors
  navy: "#222151",
  blue: "#5CADD6",
  // Form backgrounds
  lightBlue: "#E5E5EF",
  white: "#FFFFFF",
  // Borders
  border: "#E5E5EF",
  // Text
  text: "#222151",
  muted: "#666680",
};

export const INITIAL_FILTERS = {
  patientName: "",
  gender: "",
  bloodGroup: "",
  fromDate: null,
  toDate: null,
};

export const INITIAL_REGISTRATION = {
  patientName: "",
  dateOfBirth: null,
  age: "",
  gender: "",
  patientId: "",
  fileNo: "",
  registrationDate: null,
  schoolOccupation: "",
  gradeClass: "",
  residentialAddress: "",
  city: "",
  state: "",
  pinCode: "",
  emailId: "",

  fatherName: "",
  fatherMobile: "",
  fatherOccupation: "",
  motherName: "",
  motherMobile: "",
  motherOccupation: "",
  primaryContactPerson: "",
  primaryContactRelationship: "",
  primaryContactEmail: "",

  patientMobile: "",
  homeLandline: "",
  whatsappNumber: "",
  alternateContact: "",

  emergencyContactName: "",
  emergencyRelationship: "",
  emergencyPhone: "",
  emergencyAlternatePhone: "",

  referredBy: "",
  referringDoctorClinic: "",
  referralDate: null,
  heardAboutUs: [],
  referralOther: "",

  insuranceProvider: "",
  policyIdNumber: "",
  insuranceValidUntil: null,
  policyHolderName: "",
  policyHolderRelationship: "",
  policyHolderContact: "",
  paymentMode: "",

  accompanyingPersonName: "",
  accompanyingPersonRelationship: "",
  accompanyingPersonContact: "",

  declarationAccepted: false,
  patientGuardianSignature: "",
  declarationDate: null,
  staffSignature: "",
  staffNameDesignation: "",
};

export const REQUIRED_FIELDS = [
  "patientName", "dateOfBirth", "age", "gender", "patientId",
  "registrationDate", "residentialAddress", "city", "state", "pinCode",
  "patientMobile", "fatherName", "fatherMobile", "fatherOccupation",
  "motherName", "motherMobile", "motherOccupation", "primaryContactPerson",
  "primaryContactRelationship", "referredBy", "referringDoctorClinic",
  "referralDate", "accompanyingPersonName",
  "accompanyingPersonRelationship", "accompanyingPersonContact",
];
 
export const REFERRAL_OPTIONS = [
  "Doctor Referral",
  "School Referral",
  "Existing Patient",
  "Social Media",
  "Google / Website",
  "Word of Mouth",
  "Other",
];

export const PAYMENT_OPTIONS = [
  "Cash",
  "Credit / Debit Card",
  "UPI / Online Transfer",
  "Insurance",
  "Cheque",
];

// Each row mirrors the column arrangement in the uploaded VT Centre form.
// `span` is a 12-column proportion; field names map to INITIAL_REGISTRATION.
export const FORM_SECTIONS = [
  {
    number: "1",
    title: "PATIENT DETAILS",
    rows: [
      [
        { name: "patientName", label: "Patient Full Name", span: 5 },
        { name: "dateOfBirth", label: "Date of Birth (DD/MM/YYYY)", type: "date", span: 2 },
        { name: "age", label: "Age", type: "number", span: 1 },
        { name: "gender", label: "Gender", type: "gender", span: 4 },
      ],
      [
        { name: "patientId", label: "Patient ID", span: 3 },
        { name: "fileNo", label: "File No.", span: 2 },
        { name: "registrationDate", label: "Date of Registration", type: "date", span: 2 },
        { name: "schoolOccupation", label: "School / Occupation", span: 3 },
        { name: "gradeClass", label: "Grade / Class", span: 2 },
      ],
      [{ name: "residentialAddress", label: "Residential Address", span: 12 }],
      [
        { name: "city", label: "City", span: 2 },
        { name: "state", label: "State", span: 2 },
        { name: "pinCode", label: "PIN / Postal Code", span: 2 },
        { name: "emailId", label: "Email Address", type: "email", span: 6 },
      ],
    ],
  },
  {
    number: "2",
    title: "PARENT / GUARDIAN DETAILS",
    subtitle: "(complete if patient is under 18)",
    rows: [
      [
        { name: "fatherName", label: "Father's Name", span: 5 },
        { name: "fatherMobile", label: "Mobile", span: 3 },
        { name: "fatherOccupation", label: "Occupation", span: 4 },
      ],
      [
        { name: "motherName", label: "Mother's Name", span: 5 },
        { name: "motherMobile", label: "Mobile", span: 3 },
        { name: "motherOccupation", label: "Occupation", span: 4 },
      ],
      [
        { name: "primaryContactPerson", label: "Primary Contact Person", span: 4 },
        { name: "primaryContactRelationship", label: "Relationship to Patient", span: 3 },
        { name: "primaryContactEmail", label: "Email", type: "email", span: 5 },
      ],
    ],
  },
  {
    number: "3",
    title: "CONTACT NUMBERS",
    rows: [[
      { name: "patientMobile", label: "Patient Mobile", span: 3 },
      { name: "homeLandline", label: "Home / Landline", span: 3 },
      { name: "whatsappNumber", label: "WhatsApp Number", span: 3 },
      { name: "alternateContact", label: "Alternate Contact", span: 3 },
    ]],
  },
  {
    number: "4",
    title: "EMERGENCY CONTACT",
    rows: [[
      { name: "emergencyContactName", label: "Name", span: 4 },
      { name: "emergencyRelationship", label: "Relationship", span: 2 },
      { name: "emergencyPhone", label: "Phone Number", span: 3 },
      { name: "emergencyAlternatePhone", label: "Alternate Phone", span: 3 },
    ]],
  },
  {
    number: "5",
    title: "REFERRAL & SOURCE OF INFORMATION",
    rows: [[
      { name: "referredBy", label: "Referred By", span: 4 },
      { name: "referringDoctorClinic", label: "Referring Doctor / Clinic", span: 5 },
      { name: "referralDate", label: "Referral Date", type: "date", span: 3 },
    ]],
    special: "referral",
  },
  {
    number: "6",
    title: "INSURANCE / PAYMENT DETAILS",
    rows: [
      [
        { name: "insuranceProvider", label: "Insurance Provider", span: 5 },
        { name: "policyIdNumber", label: "Policy / ID Number", span: 4 },
        { name: "insuranceValidUntil", label: "Valid Until", type: "date", span: 3 },
      ],
      [
        { name: "policyHolderName", label: "Policy Holder Name", span: 5 },
        { name: "policyHolderRelationship", label: "Relationship to Patient", span: 3 },
        { name: "policyHolderContact", label: "Contact of Policy Holder", span: 4 },
      ],
    ],
    special: "payment",
  },
  {
    number: "7",
    title: "PERSON ACCOMPANYING PATIENT TODAY",
    rows: [[
      { name: "accompanyingPersonName", label: "Name", span: 5 },
      { name: "accompanyingPersonRelationship", label: "Relationship", span: 4 },
      { name: "accompanyingPersonContact", label: "Contact Number", span: 3 },
    ]],
  },
];

export const SIGNATURE_FIELDS = [
  { name: "patientGuardianSignature", label: "Patient / Guardian Signature", span: 3 },
  { name: "declarationDate", label: "Date", type: "date", span: 2 },
  { name: "staffSignature", label: "Staff Signature", span: 3 },
  { name: "staffNameDesignation", label: "Staff Name & Designation", span: 4 },
];
