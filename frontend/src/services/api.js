import axios from 'axios';
import { Alert } from 'react-native';

// This is your computer's local IP address. Use this so your phone can connect.
export const API_BASE_URL = 'http://10.240.124.185:5000';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000, // Increased timeout for slower connections/tunnels
});

export const getNotes = () => api.get('/notes');
export const getNote = (id) => api.get(`/notes/${id}`);
export const createNote = (noteData) => api.post('/notes', noteData);
export const updateNote = (id, noteData) => api.put(`/notes/${id}`, noteData);
export const deleteNote = (id) => api.delete(`/notes/${id}`);

export default api;
