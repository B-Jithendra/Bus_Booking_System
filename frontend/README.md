# 🚌 Bus Booking System

A full-stack bus booking web application built with React and Node.js/Express, allowing users to search for buses, select seats, and book tickets.

---

## 🔗 Live Demo

- **Frontend:** [your-frontend-url.vercel.app](https://your-frontend-url.vercel.app)
- **Backend:** [your-backend-url.onrender.com](https://your-backend-url.onrender.com)

> ⚠️ The backend is hosted on Render's free tier and may take 30–50 seconds to wake up on the first request after inactivity.

---

## ✨ Features

- Search buses by departure city, arrival city, and date
- Filter buses by seat type (Normal, Semi-Sleeper, Sleeper), AC/Non-AC, and departure time slots
- Visual seat map with real-time availability based on travel date
- 2-minute seat locking mechanism to prevent double bookings
- Passenger details form for each selected seat
- Booking confirmation with unique booking ID
- Admin panel to view all bookings
- Fully responsive design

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
bus-booking/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── buses.js          # API calls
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
    │   ├── buses.js
    │   └── bookings.js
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
git clone https://github.com/B-Jithendra/bus-booking.git
cd bus-booking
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
| `/seat-selection/:busId` | Seat map |
| `/booking/:busId` | Passenger details & confirmation |
| `/booking-success` | Booking success page |
| `/admin/bookings` | Admin — all bookings |
| `/contact` | Contact page |

---

## 🌐 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Set environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`
4. Build command: `npm run build`
5. Output directory: `dist`

### Backend (Render)

1. Import repo on [render.com](https://render.com)
2. Set environment variables: `MONGO_URI`, `PORT`
3. Build command: `npm install`
4. Start command: `node server.js`

---

## 📬 Submission

This project was built as part of the **Full Stack Developer Intern Assignment** for [AppWeave](https://appweave.tech).

- GitHub repo: [github.com/your-username/bus-booking](https://github.com/your-username/bus-booking)
- Submitted to: careers@appweave.tech
