import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("gradmaze_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("gradmaze_token");
      localStorage.removeItem("gradmaze_user");
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(err);
  }
);

export default api;

export const authApi = {
  login: (email: string, password: string) =>
    api.post("/auth/login", { email, password }),
  me: () => api.get("/auth/me"),
};

export const reportsApi = {
  dashboard: () => api.get("/reports/dashboard"),
};

export const studentsApi = {
  list: (params?: Record<string, string>) => api.get("/students", { params }),
  get: (id: string) => api.get(`/students/${id}`),
};

export const coursesApi = {
  list: (params?: Record<string, string>) => api.get("/courses", { params }),
};

export const feesApi = {
  list: (params?: Record<string, string>) => api.get("/fees", { params }),
  payments: () => api.get("/fees/payments"),
};

export const certificatesApi = {
  list: () => api.get("/certificates"),
  verify: (id: string) => api.get(`/certificates/verify/${id}`),
};

export const notificationsApi = {
  list: () => api.get("/notifications"),
};

export const attendanceApi = {
  student: (id?: string) => api.get(`/attendance/student/${id || ""}`),
};

export const enquiriesApi = {
  list: (params?: Record<string, string>) => api.get("/enquiries", { params }),
};
