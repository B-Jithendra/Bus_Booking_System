import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getBus } from "../api/buses.js";
import { lockSeats } from "../api/booking";

export default function SeatSelection() {
  const { busId } = useParams();
  const [searchParams] = useSearchParams();
  const date = searchParams.get("date");

  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [lockExpiry, setLockExpiry] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [error, setError] = useState("");
  const timerRef = useRef(null);
  const navigateTo = useNavigate();

  //Fetch buses
  useEffect(() => {
    const fetchBus = async () => {
      try {
        setLoading(true);
        const res = await getBus(busId, date); 
        setBus(res.data.bus);
      } catch (err) {
        console.error(err);
        setError("Failed to load bus details. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchBus();
  }, [busId, date]);

  //  Live countdown timer
  useEffect(() => {
    if (!lockExpiry) return;

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      const remaining = Math.floor((new Date(lockExpiry) - new Date()) / 1000);
      if (remaining <= 0) {
        clearInterval(timerRef.current);
        setCountdown(0);
        setLockExpiry(null);
        setSelectedSeats([]);
        alert("Seat lock expired. Please select your seats again.");
      } else {
        setCountdown(remaining);
      }
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [lockExpiry]);

  const toggleSeat = (seat) => {
    if (!seat.isAvailable) return;
    setSelectedSeats((prev) =>
      prev.includes(seat.seatNumber)
        ? prev.filter((s) => s !== seat.seatNumber)
        : [...prev, seat.seatNumber],
    );
  };

  const handleLock = async () => {
    setError("");

    if (selectedSeats.length === 0) {
      setError("Please select at least one seat before proceeding.");
      return;
    }

    if (!date) {
      setError("Travel date is missing. Please go back and search again.");
      return;
    }

    try {
      const res = await lockSeats(busId, selectedSeats, date);
      const data = res.data;

      if (data.success) {
        setLockExpiry(data.lockedUntil);
        navigateTo(`/booking/${busId}`, {
          state: {
            selectedSeats,
            totalPrice: bus.price * selectedSeats.length,
            lockedUntil: data.lockedUntil,
            date,
          },
        });
      } else {
        setError(data.message || "Unable to lock seats. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Error locking seats. Please try again.");
    }
  };

  const groupSeatsByRow = (seats) => {
    return seats.reduce((acc, seat) => {
      if (!acc[seat.row]) acc[seat.row] = [];
      acc[seat.row].push(seat);
      return acc;
    }, {});
  };

  if (loading) {
    return (
      <div className="text-center mt-5 d-flex align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!bus) {
    return (
      <div className="text-center mt-5">
        <p className="text-danger">Bus not found.</p>
      </div>
    );
  }

  const seatsByRow = groupSeatsByRow(bus.seats);

  return (
    <>
      {/* Bus Info */}
      <div className="container mt-4">
        <div className="card border p-3">
          <div className="card-body">
            <h5 className="card-title overflow-y-hidden mb-3 fs-5">{bus.name}</h5>
            <p className="card-text outfit-font-lighter mb-1">
              <i className="fa-regular fa-clock me-2 pt-1"></i>
              {bus.stops[0]?.departureTime} -{" "}
              {bus.stops[bus.stops.length - 1]?.arrivalTime}
            </p>
            <p className="card-text outfit-font-lighter mb-1">
              <i className="fa-solid fa-location-dot me-2"></i>
              {bus.stops[0]?.stopName} →{" "}
              {bus.stops[bus.stops.length - 1]?.stopName}
            </p>
            <p className="card-text outfit-font-lighter mt-2">
              <i className="fa-regular fa-calendar me-1"></i>
              {date}
              
            </p>
          </div>
        </div>
      </div>

      <div className="container px-3 mt-4">
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <div className="card p-3 border">
              <p className="text-center fs-5 mb-2">Select Your Seats</p>

              <div className="d-flex justify-content-center gap-3 my-2">
                <span className="badge bg-secondary">Booked</span>
                <span className="badge border border-dark text-dark">
                  Available
                </span>
                <span className="badge bg-primary">Selected</span>
              </div>
              <hr />
              <div className="d-flex flex-column align-items-center gap-2">
                {Object.entries(seatsByRow).map(([row, seats]) => (
                  <div key={row} className="d-flex gap-2 align-items-center">
                    {seats.map((seat, idx) => (
                      <React.Fragment key={seat.seatNumber}>
                        {idx === 2 && <div style={{ width: "24px" }} />}
                        <button
                          type="button"
                          className={`btn seat ${
                            !seat.isAvailable 
                              ? "btn-secondary"
                              : selectedSeats.includes(seat.seatNumber)
                                ? "btn-primary"
                                : "btn-outline-dark"
                          }`}
                          onClick={() => toggleSeat(seat)}
                          disabled={!seat.isAvailable}
                          style={{
                            width: "42px",
                            height: "42px",
                            fontSize: "12px",
                          }}
                        >
                          {seat.seatNumber}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                ))}
              </div>

              <p className="text-center text-muted mt-3 mb-0">
                Available: {bus.availableSeats} seats
              </p>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="col-12 col-md-6">
            <div className="card border p-3">
              <p className="fs-5 mb-2">Booking Summary</p>

              {countdown !== null && countdown > 0 && (
                <div className="alert alert-warning py-2">
                  <i className="fa-solid fa-clock me-1"></i>
                  Seats locked for{" "}
                  <strong>
                    {Math.floor(countdown / 60)}m {countdown % 60}s
                  </strong>
                </div>
              )}

              {selectedSeats.length > 0 ? (
                <>
                  <p className="mb-1">
                    Selected Seats: <strong>{selectedSeats.join(", ")}</strong>
                  </p>
                  <hr />
                  <div className="row mb-2">
                    <div className="col-8">Price per seat</div>
                    <div className="col-4 text-end">₹{bus.price}</div>
                  </div>
                  <div className="row mb-2">
                    <div className="col-8">Number of seats</div>
                    <div className="col-4 text-end">{selectedSeats.length}</div>
                  </div>
                  <hr />
                  <div className="row mb-3 fw-bold">
                    <div className="col-8">Total Price</div>
                    <div className="col-4 text-end">
                      ₹{bus.price * selectedSeats.length}
                    </div>
                  </div>
                  <div className="d-grid">
                    <button className="btn btn-primary" onClick={handleLock}>
                      Proceed to Booking
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center mt-5 text-muted">
                  <p>No seats selected yet</p>
                  <p className="small">Click on available seats to select</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
