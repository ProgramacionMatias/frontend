import axios from 'axios';

// Configuración de la instancia base de Axios
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api',
    timeout: 10000, // 10 segundos
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Interceptor para debugging o inyectar token JWT a futuro
api.interceptors.request.use(
    (config) => {
        // En este punto podrías inyectar: config.headers.Authorization = `Bearer ${token}`
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para manejo de respuestas y errores globales
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Manejo centralizado de errores (ej. 401 Unauthorized -> redirigir a Login)
        console.error('[API Error]:', error.response?.data?.message || error.message);
        return Promise.reject(error);
    }
);

export default api;
