import mongoose from 'mongoose'

const campSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    email: {
        type: String,
    },
    phone : {
        type: Number,
    },
    imageUrl: String,
  },
  {
    timestamps: true,
  }
);

export const Camp = mongoose.model("Camp", campSchema);
