import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' });

// Add JWT to headers for auth
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const authAPI = {
  signup: (data) => API.post('/auth/signup', data),
  login: (data) => API.post('/auth/login', data)
};

export const videoAPI = {
  upload: (data) => API.post('/videos/upload', data, { 
    headers: { 'Content-Type': 'multipart/form-data' } 
  }),
  getVideos: () => API.get('/videos')
};