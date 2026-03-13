import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CITIES = [
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Mumbai",
  "Pune",
  "Delhi",
  "Kolkata",
  "Vijayawada",
  "Visakhapatnam",
  "Jaipur",
  "Agra",
  "Lucknow",
  "Varanasi",
  "Bhubaneswar",
  "Vellore",
  "Hosur",
  "Kurnool",
  "Kolhapur",
  "Nellore",
  "Kakinada",
  "Rajamahendravaram",
];

export default function SearchCard() {
  const navigateTo = useNavigate();
  const [search, setSearch] = useState({
    departureCity: "",
    arrivalCity: "",
    date: "",
  });
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    //  validate all fields
    if (!search.departureCity || !search.arrivalCity || !search.date) {
      setError("Please fill in all fields.");
      return;
    }

    if (search.departureCity === search.arrivalCity) {
      setError("Departure and arrival city cannot be the same.");
      return;
    }

    const params = new URLSearchParams({
      departureCity: search.departureCity,
      arrivalCity: search.arrivalCity,
      date: search.date,
    });

    navigateTo(`/buses?${params.toString()}`);
  };

  return (
    <div className="search-card bg-white p-4">
      <h4 className="mb-3 text-center overflow-y-hidden">Bus Search</h4>

      {/* error message */}
      {error && (
        <div className="alert alert-danger py-2">{error}</div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Departure City */}
        <div className="mb-3">
          <label htmlFor="departureCity" className="form-label">
            <i className="fa-solid fa-location-dot me-1"></i> Departure City
          </label>
          <select
            id="departureCity"
            className="form-select"
            value={search.departureCity}
            onChange={(e) => setSearch({ ...search, departureCity: e.target.value })}
          >
            <option value="">Select departure city</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* Arrival City */}
        <div className="mb-3">
          <label htmlFor="arrivalCity" className="form-label">
            <i className="fa-solid fa-location-dot me-1"></i> Arrival City
          </label>
          <select
            id="arrivalCity"
            className="form-select"
            value={search.arrivalCity}
            onChange={(e) => setSearch({ ...search, arrivalCity: e.target.value })}
          >
            <option value="">Select arrival city</option>
            {CITIES.filter((city) => city !== search.departureCity).map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* Date of Travel */}
        <div className="mb-3">
          <label htmlFor="travelDate" className="form-label">
            <i className="fa-regular fa-calendar me-1"></i> Date of Travel
          </label>
          <input
            type="date"
            id="travelDate"
            className="form-control"
            value={search.date}
            min={today} 
            onChange={(e) => setSearch({ ...search, date: e.target.value })}
          />
        </div>

        <div className="d-grid">
          <button type="submit" className="btn btn-primary">
            <i className="fa-solid fa-magnifying-glass me-1"></i>
            Search Buses
          </button>
        </div>
      </form>
    </div>
  );
}