
export const REPORTS_INITIAL_DATA = [
  {
    srNo: "1",
    patientName: "xyz",
    reportType: "Binocular Vision",
    reportGenerationDate: "29/08/2026",
  },
  {
    srNo: "2",
    patientName: "abc",
    reportType: "Sports Therapy",
    reportGenerationDate: "01/09/2026",
  },
];

export const REPORT_TABLE_COLUMNS = [
  {
    accessorKey: "patientName",
    header: "Patient Name",
  },
  {
    accessorKey: "reportType",
    header: "Report Type",
  },
  {
    accessorKey: "reportGenerationDate",
    header: "Report Generation Date",
  },
  {
    accessorKey: "view",
    header: "View",
  },
];

export const REPORTS_DEFAULT_PAGE_SIZE = 5;
