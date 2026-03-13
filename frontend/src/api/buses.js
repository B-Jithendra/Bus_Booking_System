import api from './axios';  

export const getBuses = (params) => {
  return api.get('/buses', { params });
};

export const getBus = (id, date) => {
  return api.get(`/buses/${id}`, { params: { date } }); 
};
