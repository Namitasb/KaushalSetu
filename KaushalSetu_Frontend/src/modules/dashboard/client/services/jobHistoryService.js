import axios from "../../../../services/axiosInstance";

// Real, working endpoints — the old /history/* routes this file used to call don't exist on the backend.
export const getMyJobs = () => axios.get("/jobs/client");
export const getMyApplications = () => axios.get("/client/applications");
export const getMyPayments = () => axios.get("/client/payments/my-history");
