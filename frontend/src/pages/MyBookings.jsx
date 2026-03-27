import React from "react";
import { useState } from "react";
import { getMyBooking } from "../api/booking";

function MyBookings() {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState([]);

  const getMyBookings = async () => {
    try {
        if(!email){
            return alert("Enter Email")
        }
      const res = await getMyBooking(email);
      console.log(res)
      if(res.data.success) setBookings(res?.data?.bookings);
      else alert(res.data.message)
      setEmail("");
    } catch (err) {
      console.log(err);
    }
  };
  console.log(bookings);
  return (
    <>
      <div className="d-flex justify-content-center">
        <div className="card d-flex flex-row gap-3 mt-4 w-50 py-2 text-center justify-content-center">
          <input
            type="email"
            className="form-control px-5"
            style={{ width: 500 }}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
          <button className="btn btn-primary" onClick={getMyBookings}>
            Search
          </button>
        </div>
      </div>
<div className="d-flex justify-content-center mt-3">
  {bookings && bookings.length > 0 && bookings.map((b) => (
    <div key={b.bookingId} className="card w-50 d-flex flex-row gap-5 mb-3">
      <div>
        <p className="p-2 mt-3">{b.bookingId}</p>
      </div>
      <div className="p-2 mt-3 d-flex justify-content-between w-100">
        <span>Seats: {b.seats.join(", ")} ({b.seats.length})</span>
        <span className="text-success">{b.status}</span>
        <span className="text-success">₹{b.totalPrice}</span>
        <span className="text-success">
          {new Date(b.date).toLocaleString()}
        </span>
      </div>
    </div>
  ))}
</div>

    </>
  );
}

export default MyBookings;
