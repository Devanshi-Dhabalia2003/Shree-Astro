import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    poojaName: String,

    appointmentDate: Date,
    appointmentTime: String,

    status: {
      type: String,
      default: 'pending',
    },

    // 🔥 REQUIRED FOR "MY BOOKINGS"
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);
