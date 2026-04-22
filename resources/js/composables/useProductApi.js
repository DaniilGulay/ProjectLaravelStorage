import axios from 'axios';
import { useAuth } from './useAuth';

const http = axios.create({
    baseURL: '/api',
});

http.interceptors.request.use((config) => {
    const { token } = useAuth();

    if (token.value) {
        config.headers.Authorization = `Bearer ${token.value}`;
    }

    return config;
});

export function useProductApi() {
    const getProducts = (params = {}) => http.get('/products', { params });
    const getProduct = (id) => http.get(`/products/${id}`);
    const getCategories = () => http.get('/categories');
    const createProduct = (payload) => http.post('/products', payload);
    const updateProduct = (id, payload) => http.put(`/products/${id}`, payload);
    const deleteProduct = (id) => http.delete(`/products/${id}`);
    const login = (payload) => http.post('/login', payload);

    return {
        getProducts,
        getProduct,
        getCategories,
        createProduct,
        updateProduct,
        deleteProduct,
        login,
    };
}
