import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function BookingSuccess() {
  const location = useLocation();
  const navigateTo = useNavigate();

  const {
    bookingId,
    selectedSeats = [],
    totalPrice = 0,
    bus,
    date,
    passengers = [],
  } = location.state || {};

  if (!bookingId) {
    navigateTo("/");
    return null;
  }

  const getInitials = (name) =>
    name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "?";

  const avatarColors = ["bg-primary", "bg-warning", "bg-success", "bg-danger", "bg-info"];

  return (
    <div className="container mt-4 mb-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">

          {/* Success Header */}
          <div className="card border mb-3 p-4 text-center">
            <div className="d-flex justify-content-center mb-3">
              <div className="bg-success rounded-circle d-flex align-items-center justify-content-center" style={{width: 56, height: 56}}>
                <i className="fa-solid fa-check text-white fs-4"></i>
              </div>
            </div>
            <h5 className="mb-1 overflow-y-hidden">Booking Confirmed!</h5>
            <p className="text-muted mb-3">Your seats have been successfully reserved.</p>

            {/* Booking ID badge */}
            <div className="alert alert-success d-flex justify-content-between align-items-center py-2 mb-0">
              <small>Booking ID</small>
              <span className="fw-bold font-monospace">{bookingId}</span>
            </div>
          </div>

          {/* Bus Details */}
          <div className="card border mb-3">
            <div className="card-body">
              <p className="fw-bold mb-3">Bus Details</p>
              <p className="fw-bold mb-1">{bus?.name}</p>
              <p className="text-muted mb-1 small">
                <i className="fa-regular fa-clock me-2"></i>
                {bus?.stops?.[0]?.departureTime} —{" "}
                {bus?.stops?.[bus?.stops?.length - 1]?.arrivalTime}
              </p>
              <p className="text-muted mb-1 small">
                <i className="fa-solid fa-location-dot me-2"></i>
                {bus?.stops?.[0]?.stopName} →{" "}
                {bus?.stops?.[bus?.stops?.length - 1]?.stopName}
              </p>
              <p className="text-muted mb-0 small">
                <i className="fa-regular fa-calendar me-2"></i>
                {date}
              </p>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="card border mb-3">
            <div className="card-body">
              <p className="fw-bold mb-3">Booking Summary</p>
              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-muted">Selected seats</span>
                <span>{selectedSeats.join(", ")}</span>
              </div>
              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-muted">Price per seat</span>
                <span>₹{bus?.price}</span>
              </div>
              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-muted">No. of seats</span>
                <span>{selectedSeats.length}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <span className="fw-bold">Total Paid</span>
                <span className="fw-bold">₹{totalPrice}</span>
              </div>
            </div>
          </div>

          {/* Passengers */}
          <div className="card border mb-4">
            <div className="card-body">
              <p className="fw-bold mb-3">Passengers</p>
              {passengers.map((p, i) => (
                <div key={i}>
                  {i > 0 && <hr className="my-2" />}
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className={`${avatarColors[i % avatarColors.length]} rounded-circle d-flex align-items-center justify-content-center text-white`}
                        style={{ width: 36, height: 36, fontSize: 12, fontWeight: 500 }}
                      >
                        {getInitials(p.name)}
                      </div>
                      <div>
                        <p className="mb-0 fw-bold small">{p.name}</p>
                        <p className="mb-0 text-muted small">
                          {p.age} · {p.gender.charAt(0).toUpperCase() + p.gender.slice(1)}
                        </p>
                      </div>
                    </div>
                    <span className="badge bg-secondary">Seat {selectedSeats[i]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link to="/" className="btn btn-primary w-100">   
            Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}