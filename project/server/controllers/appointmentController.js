import Appointment from "../models/Appointment.js";

/* ---------------- BOOK APPOINTMENT ---------------- */
export const bookAppointment = async (req, res) => {
  try {
    const { poojaName, poojaDescription } = req.body;

    if (!poojaName || !poojaDescription) {
      return res.status(400).json({ message: "Missing booking details" });
    }

    // Optional: check if the same user already booked this pooja
    const alreadyBooked = await Appointment.findOne({
      user: req.user._id,
      poojaName,
    });

    if (alreadyBooked) {
      return res.status(409).json({
        message: "You have already booked this pooja.",
      });
    }

    const appointment = await Appointment.create({
      user: req.user._id,
      poojaName,
      poojaDescription,
      status: "confirmed",
    });

    res.status(201).json(appointment);
  } catch (err) {
    console.error("BOOKING ERROR:", err);
    res.status(500).json({ message: "Booking failed" });
  }
};

/* ---------------- GET MY APPOINTMENTS ---------------- */
export const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(appointments);
  } catch (err) {
    console.error("FETCH ERROR:", err);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

/* ---------------- CANCEL APPOINTMENT ---------------- */
export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!appointment) {
      return res.status(404).json({ message: "Booking not found" });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.json(appointment);
  } catch (err) {
    console.error("CANCEL ERROR:", err);
    res.status(500).json({ message: "Failed to cancel booking" });
  }
};
