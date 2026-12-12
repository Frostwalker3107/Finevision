
import { useCallback, useEffect, useState } from "react";
import ReportService from "../service/ReportService";

const useReport = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await ReportService.getReports();

      if (response.success) {
        setReports(response.data ?? []);
      } else {
        setReports([]);
        setError(response.message);
      }
    } catch (err) {
      setError(err.message || "Unable to fetch reports");
      setReports([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  return {
    reports,
    loading,
    error,
    fetchReports,
  };
};

export default useReport;
