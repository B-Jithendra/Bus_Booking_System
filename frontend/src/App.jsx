import { useState } from 'react'
import './App.css'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import BusList from './pages/BusList'
import SeatSelection from './pages/SeatSelection'
import Navbar from './components/Navbar'
import Contact from './pages/Contact'
import BookingConfirmation from './pages/BookingConfirmation'
import BookingSuccess from './pages/BookingSuccess'
import AdminPage from './pages/AdminPage'
import MyBookings from './pages/MyBookings'
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buses" element={<BusList />} />
        <Route path="/seat-selection/:busId" element={<SeatSelection />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking/:busId" element={<BookingConfirmation />} />
        <Route path="/booking-success/:bookingId" element={<BookingSuccess />} />
        <Route path="/admin/bookings" element={<AdminPage />} />
        <Route path="/getMyBookings" element={<MyBookings />} />


      </Routes>
    </BrowserRouter>
  )
}

export default App