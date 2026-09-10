import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
});


// REQUEST INTERCEPTOR

api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("access");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);


// RESPONSE INTERCEPTOR

api.interceptors.response.use(

    // Successful response
    (response) => {
        return response;
    },

    // Error response
    async (error) => {

        const originalRequest = error.config;

        // Only handle 401 errors
        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            const refresh = localStorage.getItem("refresh");

            // No refresh token
            if (!refresh) {

                localStorage.clear();

                window.location.href = "/login";

                return Promise.reject(error);
            }

            try {

                // Get a new access token
                const response = await axios.post(
                    "http://127.0.0.1:8000/api/token/refresh/",
                    {
                        refresh: refresh
                    }
                );

                const newAccess = response.data.access;

                // Save new access token
                localStorage.setItem(
                    "access",
                    newAccess
                );

                // Update the failed request
                originalRequest.headers.Authorization =
                    `Bearer ${newAccess}`;

                // Retry the original request
                return api(originalRequest);

            } catch (refreshError) {

                console.error(
                    "Refresh token failed:",
                    refreshError
                );

                // Refresh token is invalid/expired
                localStorage.clear();

                window.location.href = "/login";

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);


export default api;