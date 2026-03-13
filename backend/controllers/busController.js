const busService = require("../services/busService");

exports.getBuses = async (req, res, next) => {
  try {
    const { departureCity, arrivalCity, date } = req.query;

    // Validate required fields
    if (!departureCity || !arrivalCity || !date) {
      return res.status(400).json({
        success: false,
        message: "departureCity, arrivalCity and date are required",
      });
    }

    const result = await busService.getFilteredBuses(req.query);
    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

exports.getBus = async (req, res, next) => {
  try {
    const { busId } = req.params;
    const { date } = req.query; 

    if (!busId) {
      return res.status(400).json({ success: false, message: "busId is required" });
    }

    const result = await busService.getBus(busId, date); 

    if (!result.success) {
      return res.status(404).json(result);
    }

    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};