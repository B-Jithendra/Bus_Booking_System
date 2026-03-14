const mongoose = require("mongoose");

const stopSchema = new mongoose.Schema(
  {
    stopName: { type: String, required: true },
    arrivalTime: { type: String },
    departureTime: { type: String },
  },
  { _id: false },
);

const seatSchema = new mongoose.Schema(
  {
    seatNumber: { type: Number, required: true },
    row: { type: Number, required: true },
    column: { type: Number, required: true },
    seatType: {
      type: String,
      enum: ["normal", "sleeper", "semi-sleeper"],
      required: true,
    },
    isAvailable: { type: Boolean, default: true },
    lockedUntil: { type: Date, default: null },
  },
  { _id: false },
);

const busSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    stops: { type: [stopSchema], required: true },
    seats: { type: [seatSchema], required: true },
    availableSeats: { type: Number, required: true },
    price: { type: Number, required: true },
    seatTypes: {
      type: [{ type: String, enum: ["normal", "sleeper", "semi-sleeper"] }],
      required: true,
    },
    isAC: { type: Boolean, default: false },
    date: { type: [Date], required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Bus", busSchema);
