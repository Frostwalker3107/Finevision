
import { REPORTS_INITIAL_DATA } from "../constants/ReportConstants";

const reports = [...REPORTS_INITIAL_DATA];

const ReportService = {
  getReports: async () => {
    return {
      success: true,
      message: "Reports fetched successfully",
      data: [...reports],
    };
  },

  getReportById: async (srNo) => {
    const report = reports.find(
      (item) => String(item.srNo) === String(srNo)
    );

    return {
      success: Boolean(report),
      message: report
        ? "Report fetched successfully"
        : "Report not found",
      data: report || null,
    };
  },
};

export default ReportService;
