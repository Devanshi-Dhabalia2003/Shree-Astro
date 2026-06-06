import express from "express";
import Appointment from "../models/Appointment.js";
import {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
} from "../controllers/appointmentController.js";
import { protect } from "../middleware/auth.middleware.js";
import { sendCancelStatusMail } from "../utils/sendCancelStatusMail.js";
import { sendCancelRequestMail } from "../utils/sendCancelRequestMail.js";

const router = express.Router();

// ------------------ BOOK APPOINTMENT ------------------
router.post("/", protect, bookAppointment);

// ------------------ GET MY BOOKINGS ------------------
router.get("/my", protect, getMyAppointments);

// ------------------ DELETE / CANCEL APPOINTMENT ------------------
router.delete("/:id", protect, cancelAppointment);
router.put("/:id/cancel", protect, cancelAppointment);

// ------------------ REQUEST CANCEL ------------------
router.post("/request-cancel/:id", protect, async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment)
    return res.status(404).json({ message: "Appointment not found" });

  appointment.status = "cancel_requested";
  await appointment.save();

  await sendCancelRequestMail(appointment);

  res.json({ message: "Cancellation request sent to Maharaj" });
});

// ------------------ APPROVE CANCEL ------------------
router.get("/approve-cancel/:id", async (req, res) => {
  const booking = await Appointment.findById(req.params.id).populate("user");

  if (!booking || booking.status !== "cancel_requested")
    return res.send("Invalid request");

  booking.status = "cancelled";
  await booking.save();

  await sendCancelStatusMail(booking, booking.user.email, "cancelled");

  res.send("Cancellation approved & mail sent to user");
});

// ------------------ REJECT CANCEL ------------------
router.get("/reject-cancel/:id", async (req, res) => {
  const booking = await Appointment.findById(req.params.id).populate("user");

  if (!booking || booking.status !== "cancel_requested")
    return res.send("Invalid request");

  booking.status = "confirmed";
  await booking.save();

  await sendCancelStatusMail(booking, booking.user.email, "rejected");

  res.send("Cancellation rejected & mail sent to user");
});

export default router;
