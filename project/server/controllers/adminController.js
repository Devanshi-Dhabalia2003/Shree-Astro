import Booking from "../models/Booking.js";
import Pooja from "../models/Pooja.js";
import User from "../models/User.js";
import Appointment from "../models/Appointment.js";
import { sendCancelStatusMail } from "../utils/sendCancelStatusMail.js";

// ============ BOOKINGS ============

export const getAllBookings = async (req, res) => {
  try {
    // Get from Booking model
    const bookings = await Booking.find()
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    // Get from Appointment model too
    const appointments = await Appointment.find()
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    // Combine both
    const combined = [
      ...bookings.map(b => ({
        _id: b._id,
        poojaName: b.poojaName,
        appointmentDate: b.appointmentDate,
        appointmentTime: b.appointmentTime,
        status: b.status,
        user: b.user,
        createdAt: b.createdAt,
        updatedAt: b.updatedAt,
        type: 'booking'
      })),
      ...appointments.map(a => ({
        _id: a._id,
        poojaName: a.poojaName,
        appointmentDate: null,
        appointmentTime: null,
        status: a.status,
        user: a.user,
        createdAt: a.createdAt,
        updatedAt: a.updatedAt,
        type: 'appointment'
      })),
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(combined);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("user");
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["confirmed", "pending", "cancel_requested", "cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const bookingId = req.params.id;

    // Try to update Booking model first
    let booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    ).populate("user");

    // If not found in Booking, try Appointment model
    if (!booking) {
      booking = await Appointment.findByIdAndUpdate(
        bookingId,
        { status },
        { new: true }
      ).populate("user");
    }

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============ POOJAS (CREATE, READ, UPDATE, DELETE) ============

export const getAllPoojas = async (req, res) => {
  try {
    const poojas = await Pooja.find().sort({ createdAt: -1 });
    res.json(poojas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPoojaById = async (req, res) => {
  try {
    const pooja = await Pooja.findById(req.params.id);
    if (!pooja) {
      return res.status(404).json({ message: "Pooja not found" });
    }
    res.json(pooja);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPooja = async (req, res) => {
  try {
    const { name, description, price, duration, icon } = req.body;

    if (!name || !description || !price || !duration) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Handle image upload
    let imagePath = "/uploads/poojas/default.png";
    if (req.file) {
      imagePath = `/uploads/poojas/${req.file.filename}`;
    }

    const pooja = await Pooja.create({
      name,
      description,
      price: parseInt(price),
      duration,
      icon: icon || "Sparkles",
      image: imagePath,
      isActive: true,
    });

    res.status(201).json(pooja);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePooja = async (req, res) => {
  try {
    const { name, description, price, duration, icon, image, isActive } = req.body;

    const pooja = await Pooja.findById(req.params.id);
    if (!pooja) {
      return res.status(404).json({ message: "Pooja not found" });
    }

    // Update fields
    if (name) pooja.name = name;
    if (description) pooja.description = description;
    if (price) pooja.price = parseInt(price);
    if (duration) pooja.duration = duration;
    if (icon) pooja.icon = icon;
    if (isActive !== undefined) pooja.isActive = isActive;

    // Handle image upload
    if (req.file) {
      pooja.image = `/uploads/poojas/${req.file.filename}`;
    } else if (image) {
      // If image is provided but no file, use the image value (for keeping existing image)
      pooja.image = image;
    }

    await pooja.save();
    res.json(pooja);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePooja = async (req, res) => {
  try {
    const pooja = await Pooja.findByIdAndDelete(req.params.id);

    if (!pooja) {
      return res.status(404).json({ message: "Pooja not found" });
    }

    res.json({ message: "Pooja deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============ USERS ============

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!["customer", "admin", "superadmin"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============ STATS/DASHBOARD ============

export const getDashboardStats = async (req, res) => {
  try {
    // Count from Booking model
    const bookingCount = await Booking.countDocuments();
    const bookingPending = await Booking.countDocuments({ status: "pending" });
    const bookingCancelRequested = await Booking.countDocuments({ status: "cancel_requested" });

    // Count from Appointment model
    const appointmentCount = await Appointment.countDocuments();
    const appointmentPending = await Appointment.countDocuments({ status: "pending" });
    const appointmentCancelRequested = await Appointment.countDocuments({ status: "cancel_requested" });

    // Combine counts
    const totalBookings = bookingCount + appointmentCount;
    const totalUsers = await User.countDocuments({ role: "customer" });
    const totalPoojas = await Pooja.countDocuments();
    const pendingBookings = bookingPending + appointmentPending;
    const cancelRequestedBookings = bookingCancelRequested + appointmentCancelRequested;

    res.json({
      totalBookings,
      totalUsers,
      totalPoojas,
      pendingBookings,
      cancelRequestedBookings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const sendCancellationEmail = async (req, res) => {
  try {
    const { userEmail, poojaName, status } = req.body;

    if (!userEmail || !poojaName) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const booking = {
      poojaName,
      appointmentDate: new Date().toLocaleDateString(),
    };

    await sendCancelStatusMail(booking, userEmail, status);

    res.json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ message: "Failed to send email" });
  }
};