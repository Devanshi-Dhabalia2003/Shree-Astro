import express from 'express';
import Booking from '../models/Booking.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// ✅ CREATE POOJA BOOKING (USER LINKED)
router.post('/book', protect, async (req, res) => {
  try {
    const booking = await Booking.create({
      poojaName: req.body.poojaName,
      appointmentDate: req.body.appointmentDate,
      appointmentTime: req.body.appointmentTime,
      status: 'pending',

      // 🔥 THIS IS THE FIX
      user: req.user.id,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ GET MY BOOKINGS
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
