
import React from "react";

import ReportTable from "./components/ReportTable";
import useReport from "./hooks/useReport";

const Reports = () => {
  const {
    reports,
    loading,
  } = useReport();

  return (
    <div className="flex flex-col gap-6 p-6">
      <ReportTable
        reports={reports}
        loading={loading}
      />
    </div>
  );
};

export default Reports;
