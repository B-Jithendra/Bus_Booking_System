import React, { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { getBuses } from "../api/buses";

export default function BusList() {
  const [filter, setFilter] = useState(false);
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({
    seatType: [],
    isAC: [],
    departureTime: [],
  });

  //  reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [filters]);

  // fetches buses on every filter change and page change
  useEffect(() => {
    fetchBuses();
  }, [filters, page]);

  const fetchBuses = async () => {
    try {
      setLoading(true);
      const params = {
        departureCity: searchParams.get("departureCity") || "",
        arrivalCity: searchParams.get("arrivalCity") || "",
        date: searchParams.get("date") || "",
        seatType: filters.seatType.join(","),
        isAC: filters.isAC.join(","),
        departureTime: filters.departureTime.join(","),
        page,
        limit,
      };

      const res = await getBuses(params);
      setBuses(res?.data?.buses || []);
      setTotalPages(res?.data?.totalPages || 1);
      setTotal(res?.data?.total || 0);
    } catch (error) {
      console.error("Error fetching buses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckbox = (field, value, checked) => {
    setFilters((prev) => ({
      ...prev,
      [field]: checked
        ? [...prev[field], value]
        : prev[field].filter((v) => v !== value),
    }));
  };

  return (
    <div className="container my-4">
      <div className="d-flex flex-row align-items-center mb-3">
        <p className="fs-5 me-3 mb-0">Available Buses ({total})</p>
        <button className="btn btn-primary" onClick={() => setFilter(!filter)}>
          {filter ? (
            <i className="fa-solid fa-xmark"></i>
          ) : (
            <i className="fa-solid fa-filter"></i>
          )}
        </button>
      </div>

      <div className="row">
        {/* Filter Sidebar */}
        <div className={`col-lg-3 mb-4 ${filter ? "d-block" : "d-none"}`}>
          <div className="card p-3 border">
            <div className="card-body">
              <h5 className="card-title mb-3 fs-4 overflow-y-hidden">
                Filters
              </h5>

              {/* Seat Type */}
              <div className="mb-3">
                <label className="form-label">Seat Type</label>
                {["normal", "semi-sleeper", "sleeper"].map((type) => (
                  <div className="form-check" key={type}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={type}
                      onChange={(e) =>
                        handleCheckbox("seatType", type, e.target.checked)
                      }
                    />
                    <label
                      className="form-check-label outfit-font-lighter"
                      htmlFor={type}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </label>
                  </div>
                ))}
              </div>

              {/* Bus Type */}
              <div className="mb-3">
                <label className="form-label">Bus Type</label>
                {[
                  { label: "AC", value: true },
                  { label: "Non-AC", value: false },
                ].map(({ label, value }) => (
                  <div className="form-check" key={label}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={label}
                      onChange={(e) =>
                        handleCheckbox("isAC", value, e.target.checked)
                      }
                    />
                    <label
                      className="form-check-label outfit-font-lighter"
                      htmlFor={label}
                    >
                      {label}
                    </label>
                  </div>
                ))}
              </div>

              {/* Departure Time */}
              <div className="mb-3">
                <label className="form-label">Departure Time</label>
                {["morning", "afternoon", "evening", "night"].map((slot) => (
                  <div className="form-check" key={slot}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={slot}
                      onChange={(e) =>
                        handleCheckbox("departureTime", slot, e.target.checked)
                      }
                    />
                    <label
                      className="form-check-label outfit-font-lighter"
                      htmlFor={slot}
                    >
                      {slot.charAt(0).toUpperCase() + slot.slice(1)}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bus List */}
        <div className={filter ? "col-lg-9" : "col-12"}>
          {loading ? (
            <div
              className="d-flex justify-content-center align-items-center"
              style={{ minHeight: "60vh" }}
            >
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : buses.length > 0 ? (
            buses.map((bus) => (
              <div className="card mb-3 border" key={bus._id}>
                <div className="card-body">
                  <div className="row">
                    <div className="col-lg-6 col-12 mb-2">
                      <h5 className="card-title pt-2 ps-2 overflow-y-hidden">
                        {bus.name}
                      </h5>
                      <p className="card-text p-2">
                        <i className="fa-regular fa-clock me-2"></i>
                        <span className="outfit-font-lighter">
                          {bus.stops[0]?.departureTime} -{" "}
                          {bus.stops[bus.stops.length - 1]?.arrivalTime}
                        </span>
                        <br />
                        <span className="my-2 d-block">
                          <i className="fa-solid fa-location-dot pt-1"></i>
                          <span className="outfit-font-lighter ps-1">
                            {bus.stops[0]?.stopName} to{" "}
                            {bus.stops[bus.stops.length - 1]?.stopName}
                          </span>
                        </span>

                        <span className="d-block mt-1">
                          <span className="">
                            <span className="badge bg-yellowgreen text-dark mt-2 me-2">
                              {bus.seatTypes?.join(", ")}
                            </span>
                            <span className="badge bg-lightblue text-dark mt-2 me-2">
                              {bus.isAC ? "AC" : "Non-AC"}
                            </span>
                            <span className="badge bg-lightyellow text-dark mt-2">
                              {bus.availableSeats} seats left
                            </span>
                          </span>
                        </span>
                      </p>
                    </div>
                    <div className="col-lg-6 col-12 text-lg-end pt-5">
                      <p className="fw-bold text-danger d-inline">
                        ₹{bus.price}
                      </p>
                      <Link
                        to={`/seat-selection/${bus._id}?date=${searchParams.get("date")}`}
                      >
                        <button className="bg-primary border-0 text-white p-1 px-2 ms-3">
                          Book Now
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="d-flex flex-column gap-2 align-items-center justify-content-center vh-100">
              <i className="fa-regular fa-face-frown display-2"></i>
              <p className="fs-3">Oops! No buses found.</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="mt-3">
            <ul className="pagination justify-content-center align-items-center">
              <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => setPage((p) => p - 1)}
                  disabled={page === 1}
                >
                  Previous
                </button>
              </li>

              {Array.from({ length: totalPages }, (_, i) => (
                <li
                  key={i + 1}
                  className={`page-item ${page === i + 1 ? "active" : ""}`}
                >
                  <button className="page-link" onClick={() => setPage(i + 1)}>
                    {i + 1}
                  </button>
                </li>
              ))}

              <li
                className={`page-item ${page === totalPages ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page === totalPages}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}
