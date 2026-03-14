# 🚌 Bus Booking System

A full-stack bus booking web application built with React and Node.js/Express, allowing users to search for buses, select seats, and book tickets.

---

## 🔗 Live Demo

- **Frontend:** [bus-booking-system-puce.vercel.app](https://bus-booking-system-puce.vercel.app)
- **Backend API:** [bus-booking-system-fofl.onrender.com/api/buses](https://bus-booking-system-fofl.onrender.com/api/buses)
- **GitHub:** [github.com/Jithu0001/Bus_Booking_System](https://github.com/Jithu0001/Bus_Booking_System)

> ⚠️ The backend is hosted on Render's free tier and may take 30–50 seconds to wake up on the first request after inactivity.

---

## ✨ Features

- Search buses by departure city, arrival city, and date
- Filter buses by seat type (Normal, Semi-Sleeper, Sleeper), AC/Non-AC, and departure time slots
- Visual seat map with real-time availability based on travel date
- 2-minute seat locking mechanism to prevent double bookings
- Passenger details form for each selected seat
- Booking confirmation with unique booking ID (e.g. BUS-260314-X4K9PL)
- Admin panel to view and manage all bookings
- Fully responsive design — works on mobile and desktop

---

## 🛠️ Tech Stack

**Frontend**
- React (Vite)
- React Router DOM
- Bootstrap 5
- Axios
- Font Awesome

**Backend**
- Node.js
- Express.js
- MongoDB (Mongoose)

**Hosting**
- Frontend → Vercel
- Backend → Render
- Database → MongoDB Atlas

---

## 📁 Project Structure

```
Bus_Booking_System/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── buses.js              # API calls
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── SearchCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── BusList.jsx
│   │   │   ├── SeatSelection.jsx
│   │   │   ├── BookingConfirmation.jsx
│   │   │   ├── BookingSuccess.jsx
│   │   │   ├── AdminBookings.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json
│   └── package.json
│
└── backend/
    ├── controllers/
    │   ├── busController.js
    │   └── bookingController.js
    ├── models/
    │   ├── Bus.js
    │   └── Booking.js
    ├── routes/
    │   ├── busRoutes.js
    │   └── bookingRoutes.js
    ├── services/
    │   └── busService.js
    ├── utils/
    │   └── constants.js
    ├── seed.js
    ├── server.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repository

```bash
git clone https://github.com/Jithu0001/Bus_Booking_System.git
cd Bus_Booking_System
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Seed the database:

```bash
node seed.js
```

Start the backend server:

```bash
npm start
```

Backend runs at `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## 📡 API Endpoints

### Buses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/buses` | Get filtered and paginated buses |
| GET | `/api/buses/:busId` | Get a single bus with seat availability |

**Query params for `/api/buses`:**

| Param | Type | Required | Description |
|-------|------|----------|-------------|
| departureCity | string | ✅ | Departure city name |
| arrivalCity | string | ✅ | Arrival city name |
| date | string | ✅ | Travel date (YYYY-MM-DD) |
| seatType | string | ❌ | normal, semi-sleeper, sleeper |
| isAC | boolean | ❌ | true or false |
| departureTime | string | ❌ | morning, afternoon, evening, night |
| page | number | ❌ | Default: 1 |
| limit | number | ❌ | Default: 10 |

### Bookings

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings/:busId/lock` | Lock seats for 2 minutes |
| POST | `/api/bookings/:busId/book` | Confirm booking |
| GET | `/api/bookings` | Get all bookings (admin) |

---

## 🗂️ Available Routes (Frontend)

| Route | Page |
|-------|------|
| `/` | Home — search form |
| `/buses` | Bus list with filters |
| `/seat-selection/:busId` | Seat map with real-time availability |
| `/booking/:busId` | Passenger details & booking confirmation |
| `/booking-success` | Booking success with booking ID |
| `/admin/bookings` | Admin panel — view all bookings |
| `/contact` | Contact page |

---

## 🔐 Admin Panel

The admin panel is accessible at `/admin/bookings` and provides:

- Total bookings, confirmed, cancelled counts
- Total revenue from confirmed bookings
- Search bookings by booking ID or passenger name
- Filter by booking status (confirmed/cancelled)
- Paginated bookings table with bus route, date, seats, passengers, and price

> No authentication is required as per the assignment scope.

---

## 🌐 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Set root directory to `frontend`
4. Set environment variable: `VITE_API_URL=https://bus-booking-system-fofl.onrender.com/api`
5. Build command: `npm run build`
6. Output directory: `dist`

### Backend (Render)

1. Import repo on [render.com](https://render.com)
2. Set root directory to `backend`
3. Set environment variables: `MONGO_URI`, `PORT`
4. Build command: `npm install`
5. Start command: `npm start`

### Database (MongoDB Atlas)

1. Create a free M0 cluster on [MongoDB Atlas](https://cloud.mongodb.com)
2. Whitelist `0.0.0.0/0` in Network Access
3. Copy the connection string and set it as `MONGO_URI`
4. Run `node seed.js` to populate the database

---

## 📬 Submission

This project was built as part of the **Full Stack Developer Intern Assignment** for [AppWeave](https://appweave.tech).

- **GitHub:** [github.com/Jithu0001/Bus_Booking_System](https://github.com/Jithu0001/Bus_Booking_System)
- **Frontend:** [bus-booking-system-puce.vercel.app](https://bus-booking-system-puce.vercel.app)
- **Backend API:** [bus-booking-system-fofl.onrender.com/api/buses](https://bus-booking-system-fofl.onrender.com/api/buses)
- **Submitted to:** careers@appweave.tech