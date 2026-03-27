const mongoose = require("mongoose");

const generateBookingId = () => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `BUS-${year}${month}${day}-${random}`;
};

const passengerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    age: { type: Number, required: true, min: 1, max: 120 },
    gender: { type: String, enum: ["male", "female", "other"], required: true },
  },
  { _id: false },
);

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      unique: true,
      default: generateBookingId,
    },
    busId: { type: mongoose.Schema.Types.ObjectId, ref: "Bus", required: true },
    seats: [{ type: Number, required: true }],
    passengerDetails: { type: [passengerSchema], required: true },
    totalPrice: { type: Number, required: true, min: 0 },
    date: { type: Date, required: true },
    status: {
      type: String,
      enum: ["confirmed", "cancelled"],
      default: "confirmed",
    },
    email:{
      type:String,
      required:true
    }
  },
  { timestamps: true },
);

bookingSchema.index({ busId: 1, date: 1 });
bookingSchema.index({ busId: 1, seats: 1 });

module.exports = mongoose.model("Booking", bookingSchema);
