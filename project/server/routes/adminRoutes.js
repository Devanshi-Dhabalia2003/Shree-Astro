import express from "express";
import upload from "../middleware/multer.js";
import {
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  getAllPoojas,
  getPoojaById,
  createPooja,
  updatePooja,
  deletePooja,
  getAllUsers,
  getUserById,
  updateUserRole,
  getDashboardStats,
  sendCancellationEmail,
} from "../controllers/adminController.js";
import { adminProtect } from "../middleware/adminAuth.middleware.js";

const router = express.Router();

// All admin routes are protected
router.use(adminProtect);

// ============ DASHBOARD ============
router.get("/stats", getDashboardStats);

// ============ BOOKINGS ============
router.get("/bookings", getAllBookings);
router.get("/bookings/:id", getBookingById);
router.put("/bookings/:id", updateBookingStatus);
router.post("/send-cancellation-email", sendCancellationEmail);

// ============ POOJAS ============
router.get("/poojas", getAllPoojas);
router.get("/poojas/:id", getPoojaById);
router.post("/poojas", upload.single("image"), createPooja);
router.put("/poojas/:id", upload.single("image"), updatePooja);
router.delete("/poojas/:id", deletePooja);

// ============ USERS ============
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id/role", updateUserRole);

export default router;