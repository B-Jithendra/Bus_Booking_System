const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");


router.post("/:busId/lock", bookingController.lockSeats);

router.post("/:busId/book", bookingController.bookSeats);

router.get("/", bookingController.getAllBookings);

router.get("/getMyBooking", bookingController.getMyBooking);

module.exports = router;
