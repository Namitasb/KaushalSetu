import { useEffect, useState } from "react";
import { getMyJobs, getMyApplications, getMyPayments } from "../services/jobHistoryService";

export const useJobHistory = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const [j, a, p] = await Promise.all([
        getMyJobs(),
        getMyApplications(),
        getMyPayments(),
      ]);
      setJobs(j.data || []);
      setApplications(a.data || []);
      setPayments(p.data || []);
    } catch (err) {
      setError(err.response?.status === 403 ? 'Access denied. Please login again.' : 'Failed to load job history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadHistory(); }, []);

  return { jobs, applications, payments, loading, error };
};
