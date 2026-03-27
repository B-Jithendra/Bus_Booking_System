import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getBus } from "../api/buses";
import { bookSeats} from '../api/booking'

function BookingConfirmation() {
  const location = useLocation();
  const { busId } = useParams();
  const navigateTo = useNavigate();

  const {
    selectedSeats = [],
    totalPrice = 0,
    lockedUntil,
    date, 
  } = location.state || {};

  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(null); 

  const [passengers, setPassengers] = useState(
    selectedSeats.map(() => ({ name: "", age: "", gender: "" }))
  );
  const [email, setEmail] = useState("");
  // console.log(email);
  // Redirect if no state (direct URL access)
  useEffect(() => {
    if (!selectedSeats.length || !date) {
      navigateTo("/");
    }
  }, []);

  // Fetch bus details
  useEffect(() => {
    const fetchBus = async () => {
      try {
        setLoading(true);
        const res = await getBus(busId, date); 
        setBus(res.data.bus);
      } catch (err) {
        console.error(err);
        setError("Failed to load bus details.");
      } finally {
        setLoading(false);
      }
    };
    fetchBus();
  }, [busId]);

  // Live countdown from lockedUntil
  useEffect(() => {
    if (!lockedUntil) return;

    const interval = setInterval(() => {
      const remaining = Math.floor((new Date(lockedUntil) - new Date()) / 1000);
      if (remaining <= 0) {
        clearInterval(interval);
        setCountdown(0);
        alert("Seat lock expired. Please select your seats again.");
        navigateTo(`/seat-selection/${busId}?date=${date}`);
      } else {
        setCountdown(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lockedUntil]);

  const handlePassengerChange = (index, field, value) => {
    setPassengers((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  //  Validate all passenger fields
  const validatePassengers = () => {
    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (!p.name.trim()) return `Please enter name for Passenger ${i + 1}`;
      if (!p.age || p.age < 1 || p.age > 120) return `Please enter valid age for Passenger ${i + 1}`;
      if (!p.gender) return `Please select gender for Passenger ${i + 1}`;
    }
    return null;
  };

  const handleConfirmBooking = async () => {
    setError(""); 

    const validationError = validatePassengers();
    if (validationError) {
      setError(validationError);
      return;
    }
   
    if (!date) {
      setError("Travel date is missing. Please go back and search again.");
      return;
    }
    if (!email) {
      setError("Email is required");
      return;
    }
    console.log(email)
    try {
      setSubmitting(true);
      const res = await bookSeats(busId, selectedSeats, passengers, date, email);
      console.log(res.data)
      if (res.data.success) {
        navigateTo(`/booking-success/${res.data.bookingId}`, {
          state: {
            bookingId: res.data.bookingId,
            selectedSeats,
            totalPrice: res.data.totalPrice,
            bus,
            date,
            passengers,
          },
        });
      } else {
        setError(res.data.message || "Unable to confirm booking.");
      }
    } catch (err) {
      console.error(err);
      setError("Error confirming booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container px-3 mt-4">

      {/* Lock countdown */}
      {countdown !== null && countdown > 0 && (
        <div className="alert alert-warning mb-3">
          <i className="fa-solid fa-clock me-2"></i>
          Complete booking within{" "}
          <strong>
            {Math.floor(countdown / 60)}m {countdown % 60}s
          </strong>{" "}
          or your seats will be released.
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}
      <div className="card p-3 mb-4">
        <div>
          <input type="email"className="form-control" placeholder="Enter the email" onChange={(e) => setEmail(e.target.value)} />
        </div>
      </div>
      <div className="row g-3">

        {/* Passenger Details */}
        <div className="col-12 col-md-8">
          <div className="card p-3 border">
            <p className="fs-4 pt-2">Passenger Details</p>

            {selectedSeats.map((seat, index) => (
              <div key={seat} className="card p-3 mb-3 border">
                <p className="mb-2 fw-bold">
                  Passenger {index + 1} — Seat {seat}
                </p>
                <div className="row g-2">
                  <div className="col-6">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control mb-2"
                      placeholder="Full name"
                      value={passengers[index].name}
                      onChange={(e) =>
                        handlePassengerChange(index, "name", e.target.value)
                      }
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label">Age</label>
                    <input
                      type="number"
                      className="form-control mb-2"
                      placeholder="Age"
                      min={1}
                      max={120}
                      value={passengers[index].age}
                      onChange={(e) =>
                        handlePassengerChange(index, "age", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="mt-3">
                  <label className="form-label">Gender</label>
                  <div className="d-flex gap-3">
                    {["male", "female", "other"].map((g) => (
                      <div className="form-check ms-1" key={g}>
                        <input
                          type="radio"
                          className="form-check-input "
                          id={`gender-${seat}-${g}`}
                          name={`gender-${seat}`}
                          checked={passengers[index].gender === g}
                          onChange={() =>
                            handlePassengerChange(index, "gender", g)
                          }
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`gender-${seat}-${g}`}
                        >
                          {g.charAt(0).toUpperCase() + g.slice(1)}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <button
              className="btn btn-primary w-100 mt-1"
              onClick={handleConfirmBooking}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Confirming...
                </>
              ) : (
                "Confirm Booking"
              )}
            </button>
          </div>
        </div>

        {/* Bus + Booking Summary */}
        <div className="col-12 col-md-4">
          <div className="card border p-3 mb-3">
            <p className="fs-5 mb-1">Bus Details</p>
            <hr />
            <p className="fw-bold mb-1">{bus?.name}</p>
            <p className="outfit-font-lighter mb-1">
              <i className="fa-regular fa-clock me-2"></i>
              {bus?.stops?.[0]?.departureTime} -{" "}
              {bus?.stops?.[bus?.stops?.length - 1]?.arrivalTime}
            </p>
            <p className="outfit-font-lighter mb-1">
              <i className="fa-solid fa-location-dot me-2"></i>
              {bus?.stops?.[0]?.stopName} →{" "}
              {bus?.stops?.[bus?.stops?.length - 1]?.stopName}
            </p>
            <p className="outfit-font-lighter mb-0">
              <i className="fa-regular fa-calendar me-2"></i>
              {date}
            </p>
          </div>

          <div className="card border p-3">
            <p className="fs-5 mb-1">Booking Summary</p>
            <hr />
            <div className="row mb-2 outfit-font-lighter">
              <div className="col-7">Selected Seats</div>
              <div className="col-5 text-end">{selectedSeats.join(", ")}</div>
            </div>
            <div className="row mb-2 outfit-font-lighter">
              <div className="col-7">Price per seat</div>
              <div className="col-5 text-end">₹{bus?.price}</div>
            </div>
            <div className="row mb-2 outfit-font-lighter">
              <div className="col-7">No. of seats</div>
              <div className="col-5 text-end">{selectedSeats.length}</div>
            </div>
            <hr />
            <div className="row fw-bold">
              <div className="col-7">Total Price</div>
              <div className="col-5 text-end">₹{totalPrice}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;