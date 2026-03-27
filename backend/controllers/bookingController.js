const busService = require("../services/busService");
const Booking = require("../models/Booking");

exports.lockSeats = async (req, res, next) => {
  try {
    const { busId } = req.params;
    const { seatNumbers, date } = req.body; 

    if (!busId || !seatNumbers || !date) {
      return res.status(400).json({
        success: false,
        message: "busId, seatNumbers and date are required",
      });
    }

    if (!Array.isArray(seatNumbers) || seatNumbers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "seatNumbers must be a non-empty array",
      });
    }

    const result = await busService.lockSeats(busId, seatNumbers, date);

    if (!result.success) {
      return res.status(400).json(result);
    }

    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

exports.bookSeats = async (req, res, next) => {
  try {
    const { busId } = req.params;
    const { seatNumbers, passengerDetails, date,email } = req.body;

    // Validate required fields
    if (!busId || !seatNumbers || !passengerDetails || !date) {
      return res.status(400).json({
        success: false,
        message: "busId, seatNumbers, passengerDetails and date are required",
      });
    }

    if (!Array.isArray(seatNumbers) || seatNumbers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "seatNumbers must be a non-empty array",
      });
    }

    if (!Array.isArray(passengerDetails) || passengerDetails.length === 0) {
      return res.status(400).json({
        success: false,
        message: "passengerDetails must be a non-empty array",
      });
    }

    if (seatNumbers.length !== passengerDetails.length) {
      return res.status(400).json({
        success: false,
        message: "Each seat must have a corresponding passenger detail",
      });
    }

    if(!email){
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // parse age to Number before passing to service
    const parsedPassengers = passengerDetails.map((p) => ({
      ...p,
      age: Number(p.age),
    }));

    const result = await busService.bookSeats(busId, seatNumbers, parsedPassengers, date,email);
  

    if (!result.success) {
      return res.status(400).json(result);
    }

    return res.status(201).json(result);
  } catch (err) {
    console.error("bookSeats error:", err.message);
    next(err);
  }
};

exports.getAllBookings = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const query = {};
    if (status) query.status = status;
    if (search) query.bookingId = { $regex: search, $options: "i" };

    const total = await Booking.countDocuments(query);
    const bookings = await Booking.find(query)
      .populate("busId", "name stops") 
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    return res.status(200).json({
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      bookings,
    });
  } catch (err) {
    next(err);
  }

 
};
 exports.getMyBooking = async(req,res,next) =>{
    try{
      console.log(req)
      const {email} = req.query;
      console.log(email)
      if(!email){
        return res.json({message:"email is required", success:false})
      };
      console.log(email)
      const bookings = await busService.getMyBookings(email);
      if(bookings.length <=0) return res.json({success:false, message:"Bookings not found with that email"})
      return res.status(200).json({
        success:true,
      bookings,
    });
    }catch(err){
      console.log(err)
      next(err);
    }
  };