const axios = require('axios');
const { setupCache } = require('axios-cache-interceptor');

function createAxiosInstance(baseURL) {
  let api = setupCache(
    axios.create({
      baseURL,
      timeout: 5000 // 5 seconds
    }),
    {
      ttl: 1000 * 60 * 5 // 5 minutes cache
    }
  );

  // Request Interceptor
  api.interceptors.request.use(
    (config) => {
      console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response Interceptor
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (!error.response) {
        console.log("Network error or No response from server.");
      } else {
        console.log("API Error:", error.response.status, error.response.data);
      }
      return Promise.reject(error);
    }
  );

  return api;
}

module.exports = createAxiosInstance;