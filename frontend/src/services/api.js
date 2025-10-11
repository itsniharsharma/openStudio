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
  getVideos: () => API.get('/videos'),
  getVideoById: (id) => API.get(`/videos/${id}`),
  addComment: (id, data) => API.post(`/videos/${id}/comment`, data),
  getUserVideos: (userId) => API.get(`/videos/user/${userId}`)
};

export const profileAPI = {
  getProfile: (userId) => API.get(`/profile/${userId}`),
  updateProfile: (data) => API.put('/profile/update', data),
  followUser: (userId) => API.post(`/profile/follow/${userId}`)
};

export const liveStreamAPI = {
  createStream: (data) => API.post('/livestream/create', data),
  getLiveStreams: () => API.get('/livestream'),
  getStreamById: (id) => API.get(`/livestream/${id}`),
  endStream: (id) => API.post(`/livestream/${id}/end`),
  joinStream: (id) => API.post(`/livestream/${id}/join`)
};