import mongoose, { Schema } from "mongoose";

const GuestSchema = new Schema(
  {
    slug: {
      type: String,
      unique: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
    },

    email: String,

    phone: String,

    attending: {
      type: Boolean,
      required: true,
    },

    guests: {
      type: Number,
      default: 1,
    },

    meal: {
      type: String,
      default: "",
    },

    message: {
      type: String,
      default: "",
    },

    confirmedAt: Date,
  },
  {
    timestamps: true,
  }
);

export default
  mongoose.models.Guest ||
  mongoose.model("Guest", GuestSchema);