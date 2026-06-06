import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },
    amount: Number,
    paymentMethod: String,
    paymentStatus: String,
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
