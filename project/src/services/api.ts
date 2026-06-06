import { getApiUrl } from "@/config/api-config";

const API = getApiUrl(); // backend URL - dynamic based on environment

const getToken = () => localStorage.getItem("token");

// ----------------------- AUTH -----------------------
export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
  phone: string;
  role?: string;
}) => {
  const res = await fetch(`${API}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const loginUser = async (data: { email: string; password: string }) => {
  const res = await fetch(`${API}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await res.json();

  if (result.token) {
    localStorage.setItem("token", result.token);
  }

  return result;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};

// ----------------------- PROFILE -----------------------
export const getProfile = async (token?: string) => {
  const res = await fetch(`${API}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token || getToken()}` },
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to fetch profile.");
  }
  return res.json();
};

export const updateProfile = async (
  data: { name: string; phone: string; address: string },
  token?: string
) => {
  const res = await fetch(`${API}/api/auth/me`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token || getToken()}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to update profile.");
  }
  return res.json();
};

// ----------------------- APPOINTMENTS -----------------------
export const bookAppointment = async (data: { poojaName: string, poojaDescription: string }) => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("User not logged in");

  const res = await fetch(`${API}/api/appointments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Booking failed");
  }
  return res.json();
};

export const getMyBookings = async () => {
  const res = await fetch(`${API}/api/appointments/my`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Failed to fetch bookings");
  return res.json();
};

export const requestCancelBooking = async (id: string) => {
  const res = await fetch(`${API}/api/appointments/request-cancel/${id}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
  if (!res.ok) throw new Error("Request failed");
  return res.json();
};

// ----------------------- PAYMENTS -----------------------
export const savePayment = async (
  data: { appointmentId: string; amount: number; paymentMethod: string; paymentStatus: string },
  token?: string
) => {
  const res = await fetch(`${API}/api/payments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token || getToken()}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

// ----------------------- ADMIN -----------------------
export const getAllAppointments = async (token?: string) => {
  const res = await fetch(`${API}/api/admin/appointments`, {
    headers: { Authorization: `Bearer ${token || getToken()}` },
  });
  return res.json();
};

export const getAllPayments = async (token?: string) => {
  const res = await fetch(`${API}/api/admin/payments`, {
    headers: { Authorization: `Bearer ${token || getToken()}` },
  });
  return res.json();
};


// ----------------------- ADMIN POOJAS -----------------------
export const createPooja = async (data: {
  name: string;
  description: string;
  price: number;
  duration: string;
  icon?: string;
  image?: string;
}) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/api/admin/poojas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updatePooja = async (id: string, data: any) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/api/admin/poojas/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deletePooja = async (id: string) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/api/admin/poojas/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
};

// ----------------------- ADMIN BOOKINGS -----------------------
export const getAllBookings = async () => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/api/admin/bookings`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
};

export const updateBookingStatus = async (
  id: string,
  status: "confirmed" | "pending" | "cancel_requested" | "cancelled"
) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/api/admin/bookings/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
  return res.json();
};

// ----------------------- ADMIN USERS -----------------------
export const getAllUsers = async () => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/api/admin/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
};

export const updateUserRole = async (
  id: string,
  role: "customer" | "admin" | "superadmin"
) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/api/admin/users/${id}/role`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ role }),
  });
  return res.json();
};

// ----------------------- ADMIN DASHBOARD -----------------------
export const getDashboardStats = async () => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/api/admin/stats`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
};