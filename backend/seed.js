const mongoose = require("mongoose");
const Bus = require("./models/Bus");
const dotenv = require("dotenv");
dotenv.config();


const BUS_OPERATORS = [
  "Orange Tours",
  "VRL Travels",
  "KSRTC Deluxe",
  "APSRTC Super Luxury",
  "SRS Express",
  "Kaveri Travels",
  "Morning Star",
  "Meghana Travels",
  "Rajdhani Express",
  "GreenLine Travels",
];

const ROUTES = [
  {
    stops: [
      { stopName: "Bangalore", departureTime: "20:00" },
      { stopName: "Hosur", arrivalTime: "21:00", departureTime: "21:10" },
      { stopName: "Chennai", arrivalTime: "05:00" },
    ],
  },
  {
    stops: [
      { stopName: "Hyderabad", departureTime: "21:00" },
      { stopName: "Kurnool", arrivalTime: "00:30", departureTime: "00:45" },
      { stopName: "Bangalore", arrivalTime: "06:00" },
    ],
  },
  {
    stops: [
      { stopName: "Mumbai", departureTime: "18:00" },
      { stopName: "Pune", arrivalTime: "21:00", departureTime: "21:15" },
      { stopName: "Kolhapur", arrivalTime: "00:30", departureTime: "00:45" },
      { stopName: "Bangalore", arrivalTime: "08:00" },
    ],
  },
  {
    stops: [
      { stopName: "Chennai", departureTime: "22:00" },
      { stopName: "Vellore", arrivalTime: "00:00", departureTime: "00:15" },
      { stopName: "Bangalore", arrivalTime: "04:00" },
    ],
  },
  {
    stops: [
      { stopName: "Delhi", departureTime: "07:00" },
      { stopName: "Agra", arrivalTime: "10:00", departureTime: "10:15" },
      { stopName: "Jaipur", arrivalTime: "14:00" },
    ],
  },
  {
    stops: [
      { stopName: "Hyderabad", departureTime: "06:00" },
      { stopName: "Vijayawada", arrivalTime: "09:30", departureTime: "09:45" },
      { stopName: "Chennai", arrivalTime: "15:00" },
    ],
  },
  {
    stops: [
      { stopName: "Bangalore", departureTime: "22:30" },
      { stopName: "Hyderabad", arrivalTime: "07:30" },
    ],
  },
  {
    stops: [
      { stopName: "Pune", departureTime: "20:00" },
      { stopName: "Hyderabad", arrivalTime: "06:00" },
    ],
  },
  {
    stops: [
      { stopName: "Kolkata", departureTime: "08:00" },
      { stopName: "Bhubaneswar", arrivalTime: "13:00", departureTime: "13:15" },
      { stopName: "Visakhapatnam", arrivalTime: "20:00" },
    ],
  },
  {
    stops: [
      { stopName: "Delhi", departureTime: "20:00" },
      { stopName: "Lucknow", arrivalTime: "02:00", departureTime: "02:15" },
      { stopName: "Varanasi", arrivalTime: "07:00" },
    ],
  },
  {
    stops: [
      { stopName: "Kakinada", departureTime: "18:00" },
      { stopName: "Rajamahendravaram", arrivalTime: "19:00", departureTime: "19:10" },
      { stopName: "Vijayawada", arrivalTime: "21:30", departureTime: "21:45" },
      { stopName: "Hyderabad", arrivalTime: "03:00" },
    ],
  },
  {
    stops: [
      { stopName: "Kakinada", departureTime: "17:00" },
      { stopName: "Rajamahendravaram", arrivalTime: "18:00", departureTime: "18:10" },
      { stopName: "Vijayawada", arrivalTime: "20:30", departureTime: "20:45" },
      { stopName: "Nellore", arrivalTime: "00:30", departureTime: "00:45" },
      { stopName: "Bangalore", arrivalTime: "07:00" },
    ],
  },
];


const SEAT_CONFIGS = [
  { totalSeats: 32, rows: 8,  seatType: "normal" },
  { totalSeats: 36, rows: 9,  seatType: "semi-sleeper" },
  { totalSeats: 40, rows: 10, seatType: "sleeper" },
];

function generateSeats(totalSeats, rows, seatType) {
  const COLUMNS = [1, 2, 3, 4];
  const seats = [];
  let seatNumber = 1;

  for (let row = 1; row <= rows; row++) {
    for (const col of COLUMNS) {
      seats.push({
        seatNumber,
        row,
        column: col,
        seatType,         
        isAvailable: true, 
        lockedUntil: null,
      });
      seatNumber++;
    }
  }

  return seats;
}

function generateDates() {
  const dates = [];
  for (let i = 0; i < 30; i++) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + i);
    dates.push(d);
  }
  return dates;
}


async function seedBuses() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    await Bus.deleteMany();
    console.log("🗑️  Cleared existing buses");

    const buses = [];

    for (const route of ROUTES) {
      const busesPerRoute = Math.floor(Math.random() * 3) + 4; 

      for (let i = 0; i < busesPerRoute; i++) {
        const config = SEAT_CONFIGS[Math.floor(Math.random() * SEAT_CONFIGS.length)];
        const seats = generateSeats(config.totalSeats, config.rows, config.seatType);

        buses.push({
          name: BUS_OPERATORS[Math.floor(Math.random() * BUS_OPERATORS.length)],
          stops: route.stops,
          seats,
          availableSeats: config.totalSeats, 
          price: Math.floor(Math.random() * 800) + 200, 
          seatTypes: [config.seatType],  
          isAC: Math.random() > 0.4,       
          date: generateDates(),
        });
      }
    }

    await Bus.insertMany(buses);
    console.log(` Seeded ${buses.length} buses across ${ROUTES.length} routes!`);
  } catch (err) {
    console.error(" Seeding failed:", err);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Disconnected from MongoDB");
  }
}

seedBuses();