// 统一错误处理器
export const handleApiError = (error) => {
    // 1. 网络错误（无法连接到服务器）
    if (error.message === 'Network Error') {
        return '无法连接到服务器，请检查网络连接';
    }

    // 2. 超时错误
    if (error.code === 'ECONNABORTED') {
        return '请求超时，请稍后重试';
    }

    // 3. 服务器返回的错误响应
    if (error.response && error.response.data) {
        const { code, message } = error.response.data;

        // 通用的HTTP状态码错误处理
        return `(${code}) ${message}}`;
    }

    // 4. 其他未知错误
    return '系统错误，请稍后重试';
};