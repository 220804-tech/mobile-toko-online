import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// Catatan: Ganti LOCAL_IP dengan IP Address komputer kamu (misal 192.168.1.5) 
// agar bisa diakses dari device fisik/emulator.
const LOCAL_IP = 'localhost';
const API_URL = `http://${LOCAL_IP}:5001/api`;

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor untuk menambah token ke header
api.interceptors.request.use(async (config) => {
    const token = await SecureStore.getItemAsync('userToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const login = async (email, password) => {
    const response = await api.post('/users/login', { email, password });
    if (response.data.token) {
        await SecureStore.setItemAsync('userToken', response.data.token);
        await SecureStore.setItemAsync('userData', JSON.stringify(response.data));
    }
    return response.data;
};

export const register = async (name, email, password) => {
    const response = await api.post('/users/register', { name, email, password });
    if (response.data.token) {
        await SecureStore.setItemAsync('userToken', response.data.token);
        await SecureStore.setItemAsync('userData', JSON.stringify(response.data));
    }
    return response.data;
};

export const logout = async () => {
    await SecureStore.deleteItemAsync('userToken');
    await SecureStore.deleteItemAsync('userData');
};

export const getAllTutorials = async () => {
    const response = await api.get('/tutorials');
    return response.data;
};

export const getTutorialById = async (id) => {
    const response = await api.get(`/tutorials/${id}`);
    return response.data;
};

export default api;
