import api from './axios'

export const lockSeats = (busId, seatNumbers, date) => {
  return api.post(`/bookings/${busId}/lock`, { seatNumbers, date }); 
};

export const bookSeats = (busId, seatNumbers, passengerDetails, date,email) => {
    
  return api.post(`/bookings/${busId}/book`, { seatNumbers, passengerDetails, date, email }); 
};
export const getAllBookings = (params) => {
  return api.get("/bookings", { params });
};
export const getMyBooking = (email) =>{
  return api.get("/bookings/getMyBooking",
    {
      params:{email}
    }
      );
}