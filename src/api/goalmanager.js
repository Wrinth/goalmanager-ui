import axios from 'axios';
import { handleApiError } from './handleError';


// 获取基础API URL（根据环境变量）
const baseURL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

const api = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true
});

// 添加请求拦截器
api.interceptors.request.use(
    config => {
        // 排除登录和注册请求
        const isAuthRequest = config.url.includes('/api/auth/login') || config.url.includes('/api/auth/signup');

        if (!isAuthRequest) {
            const token = localStorage.getItem('authToken');
            if (token) {
                config.headers['Authorization'] = `Bearer ${token}`;
            }
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

// 添加响应拦截器处理401/403错误
api.interceptors.response.use(
    response => response,
    error => {
        if (error.response) {
            if (error.response.status === 401) {
                // 处理未授权错误（如重定向到登录页）
                console.error('Unauthorized, redirecting to login');
                // 示例：window.location.href = '/login';
            } else if (error.response.status === 403) {
                console.error('Forbidden: ', error.response.data);
            }
        }
        return Promise.reject(error);
    }
);

// 注册接口
export const signup = async (userData) => {
    try {
        const response = await api.post('/api/auth/signup', {
            email: userData.email,
            password: userData.password,
            username: userData.username,
            interests: userData.interests || [],
            hobbies: userData.hobbies || [],
            strengths: userData.strengths || []
        });

        return response.data.data;
    } catch (error) {
        throw new Error(handleApiError(error));
    }
};

// 登录接口
export const login = async (credentials) => {
    try {
        const response = await api.post('/api/auth/login', {
            email: credentials.email,
            password: credentials.password
        });

        return response.data.data;
    } catch (error) {
        throw new Error(handleApiError(error));
    }
};

export const updateUserProfile = async (userId, userData) => {
    try {
        const response = await api.post('/api/users/update', userData, {
            params: { userId }
        });
        return response.data.data;
    } catch (error) {
        throw new Error(handleApiError(error));
    }
};

// 环境配置（可选，用于调试）
export const getApiConfig = () => ({
    baseURL,
    environment: process.env.REACT_APP_GOALMANAGER_API_BASE_URL || 'local'
});