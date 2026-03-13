import api from './axios'

export const lockSeats = (busId, seatNumbers, date) => {
  return api.post(`/bookings/${busId}/lock`, { seatNumbers, date }); 
};

export const bookSeats = (busId, seatNumbers, passengerDetails, date) => {
    
  return api.post(`/bookings/${busId}/book`, { seatNumbers, passengerDetails, date }); 
};
export const getAllBookings = (params) => {
  return api.get("/bookings", { params });
};