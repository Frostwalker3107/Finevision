export const PATIENT_TABLE_CONFIG = [
  {
    accessorKey: "patientId",
    header: "Patient ID",
    size: 150,
    minSize: 120,
    format: "text",
  },
  {
    accessorKey: "patientName",
    header: "Patient Name",
    size: 200,
    minSize: 150,
    format: "text",
  },
  {
    accessorKey: "age",
    header: "Age",
    size: 80,
    minSize: 60,
    format: "number",
  },
  {
    accessorKey: "gender",
    header: "Gender",
    size: 110,
    minSize: 90,
    format: "text",
  },
  {
    accessorKey: "registrationDate",
    header: "Registration Date",
    size: 160,
    minSize: 130,
    format: "date",
  },
  {
    accessorKey: "mobileNo",
    header: "Mobile No",
    size: 150,
    minSize: 120,
    format: "text",
  },
  {
    accessorKey: "bloodGroup",
    header: "Blood Group",
    size: 120,
    minSize: 100,
    format: "text",
  },
];

export const PATIENT_FILTER_CONFIG = [
  {
    accessorKey: "patientName",
    label: "Patient Name",
    type: "autocomplete",
    optionsKey: "patientName",
    all_options: true,
    size: 600,
    minSize: 180,
    maxSize: 600,
  },
  {
    accessorKey: "gender",
    label: "Gender",
    type: "autocomplete",
    optionsKey: "gender",
    all_options: true,
    size: 160,
    minSize: 120,
    maxSize: 200,
  },
  {
    accessorKey: "fromDate",
    label: "From Date",
    type: "date",
    format: "dd-MM-yyyy",
    size: 180,
    minSize: 150,
    maxSize: 220,
  },
  {
    accessorKey: "toDate",
    label: "To Date",
    type: "date",
    format: "dd-MM-yyyy",
    size: 180,
    minSize: 150,
    maxSize: 220,
  },
];


export const INITIAL_FILTERS = {
  patientName: null,
  gender: null,
  fromDate: null,
  toDate: null,
};