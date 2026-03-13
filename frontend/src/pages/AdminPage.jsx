import React, { useState, useEffect } from "react";
import { getAllBookings } from "../api/booking";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  useEffect(() => {
    fetchBookings();
  }, [page, statusFilter]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await getAllBookings({ page, limit, status: statusFilter, search });
      setBookings(res.data.bookings || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchBookings();
  };

  const totalRevenue = bookings
    .filter((b) => b.status === "confirmed")
    .reduce((sum, b) => sum + b.totalPrice, 0);

  const confirmed = bookings.filter((b) => b.status === "confirmed").length;
  const cancelled = bookings.filter((b) => b.status === "cancelled").length;

  return (
    <div className="container my-4">
      <div className="mb-4">
        <h5 className="mb-0 overflow-y-hidden">All Bookings</h5>
        <p className="text-muted small mb-0">View and manage all bus bookings</p>
      </div>

      {/* Metrics */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3">
          <div className="card border p-3 text-center">
            <p className="text-muted small mb-1">Total Bookings</p>
            <p className="fs-4 fw-bold mb-0">{bookings.length}</p>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card border p-3 text-center">
            <p className="text-muted small mb-1">Confirmed</p>
            <p className="fs-4 fw-bold mb-0 text-success">{confirmed}</p>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card border p-3 text-center">
            <p className="text-muted small mb-1">Cancelled</p>
            <p className="fs-4 fw-bold mb-0 text-danger">{cancelled}</p>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card border p-3 text-center">
            <p className="text-muted small mb-1">Total Revenue</p>
            <p className="fs-4 fw-bold mb-0">₹{totalRevenue.toLocaleString("en-IN")}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card border mb-3">
        <div className="card-body py-2 justify-content-center">
          <form className="d-flex gap-2 flex-wrap justify-content-center" onSubmit={handleSearch}>
            <input
              type="text"
              className="form-control"
              placeholder="Search by booking ID..."
              value={search}
              style={{ maxWidth: 500 }}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="form-select"
              style={{ maxWidth: 160 }}
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            >
              <option value="">All status</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
        </div>
      </div>

      {/* Table */}
      <div className="card border">
        {loading ? (
          <div className="text-center p-5">
            <div className="spinner-border text-primary"></div>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th className="small">Booking ID</th>
                  <th className="small">Route</th>
                  <th className="small">Date</th>
                  <th className="small">Seats</th>
                  <th className="small">Passengers</th>
                  <th className="small">Total</th>
                  <th className="small">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center text-muted py-5">
                      No bookings found
                    </td>
                  </tr>
                ) : (
                  bookings.map((b) => (
                    <tr key={b._id}>
                      <td className="font-monospace small">{b.bookingId}</td>
                      <td className="small">
                        {b.busId?.stops?.[0]?.stopName} →{" "}
                        {b.busId?.stops?.[b.busId?.stops?.length - 1]?.stopName}
                      </td>
                      <td className="small text-muted">{new Date(b.date).toLocaleDateString("en-IN")}</td>
                      <td className="small">{b.seats.join(", ")}</td>
                      <td className="small">{b.passengerDetails?.[0]?.name}{b.passengerDetails?.length > 1 ? ` +${b.passengerDetails.length - 1}` : ""}</td>
                      <td className="small fw-bold">₹{b.totalPrice.toLocaleString("en-IN")}</td>
                      <td>
                        <span className={`badge ${b.status === "confirmed" ? "bg-success" : "bg-danger"}`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="card-footer d-flex justify-content-center">
            <ul className="pagination mb-0">
              <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => setPage((p) => p - 1)}>Previous</button>
              </li>
              {Array.from({ length: totalPages }, (_, i) => (
                <li key={i + 1} className={`page-item ${page === i + 1 ? "active" : ""}`}>
                  <button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button>
                </li>
              ))}
              <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => setPage((p) => p + 1)}>Next</button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}