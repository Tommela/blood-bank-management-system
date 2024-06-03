import mongoose from 'mongoose'

const appointmentSchema = new mongoose.Schema(
    
  {
    username: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      required: true,
    },
    hospitalId: {
      type: String,
      required: true,
    },
    bloodType: {
      type: String,
      required: true,
    },
    comment: {
      type: String,
    },
    type: {
      type: String,
      required: true,
    },
    action: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export const Appointment = mongoose.model("Appointment", appointmentSchema);