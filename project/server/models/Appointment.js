import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    poojaName: {
      type: String,
      required: true,
    },
    poojaDescription: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: [
        "confirmed",
        "cancel_requested",
        "cancel_approved",
        "cancel_rejected",
        "cancelled",
      ],
      default: "confirmed",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);
