import axios from '@/services/axiosInstance';

// Admins and supervisors hit parallel endpoints with identical shapes —
// pick the right base path for whoever is logged in.
const basePath = (role) => (role === 'SUPERVISOR' ? '/supervisor/kyc' : '/admin/kyc');

export const fetchAllKycs = (role, status) =>
  axios.get(basePath(role), { params: status ? { status } : {} });

export const fetchKycDetail = (role, kycId) =>
  axios.get(`${basePath(role)}/${kycId}`);

// decision: 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'REUPLOAD_REQUESTED'
export const decideKyc = (role, kycId, decision, remarks) =>
  axios.post(`${basePath(role)}/${kycId}/decision`, { decision, remarks });
