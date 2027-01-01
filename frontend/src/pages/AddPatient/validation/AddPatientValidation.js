
import * as yup from "yup";

const AddPatientValidation = yup.object({
  fullName: yup
    .string()
    .trim()
    .required("Patient name is required")
    .max(255, "Patient name cannot exceed 255 characters"),

  registrationDate: yup
    .string()
    .required("Registration date is required")
    .test(
      "valid-date",
      "Please enter a valid registration date",
      (value) => {
        if (!value) return false;

        const date = new Date(`${value}T00:00:00`);
        return !Number.isNaN(date.getTime());
      }
    ),

  age: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === "" || originalValue === null
        ? undefined
        : value
    )
    .min(0, "Age cannot be negative")
    .max(150, "Age cannot exceed 150")
    .typeError("Age must be a valid number")
    .required("Age is required"),

  gender: yup
    .string()
    .required("Gender is required"),

  bloodGroup: yup
    .string()
    .required("Blood group is required"),

  mobileNo: yup
    .string()
    .required("Mobile number is required")
    .matches(
      /^[0-9]{10}$/,
      "Mobile number must contain exactly 10 digits"
    ),

  emailId: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Please provide a valid email address")
    .max(255, "Email cannot exceed 255 characters"),

  occupation: yup
    .string()
    .max(127, "Occupation cannot exceed 127 characters"),

  chiefComplaints: yup.string(),
  medicalHistory: yup.string(),
  recommendations: yup.string(),

  visionRecords: yup.object().nullable(),
  previousGlassPrescription: yup.object().nullable(),
  coverTest: yup.object().nullable(),
  arReadings: yup.object().nullable(),
  keratometry: yup.object().nullable(),
  slitLampExamination: yup.object().nullable(),
  subjectiveRefraction: yup.object().nullable(),
});

export default AddPatientValidation;
