import express from "express";
import Payment from "../models/Payment.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * POST - Save Payment
 * Protected route (Customer must be logged in)
 */
router.post("/", protect, async (req, res) => {
  try {
    const { appointmentId, amount, paymentMethod, paymentStatus } = req.body;

    // Validate required fields
    if (!appointmentId || !amount || !paymentMethod || !paymentStatus) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const payment = await Payment.create({
      userId: req.user.id,
      appointmentId,
      amount,
      paymentMethod,
      paymentStatus,
    });

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;