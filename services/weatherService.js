require('dotenv').config();
const createAxiosInstance = require('../config/axiosClient');

const weatherAPI = createAxiosInstance(process.env.WEATHER_BASE_URL);

async function getWeather(city) {
  try {
    const response = await weatherAPI.get('/weather', {
      params: {
        q: city,
        appid: process.env.WEATHER_API_KEY,
      }
    });

    return {
      city: response.data.name,
      temp: response.data.main.temp,
      weather: response.data.weather[0].description
    };

  } catch (error) {
    if (error.response) {
      return { error: error.response.data.message };
    }
    return { error: "Weather service unavailable" };
  }
}

module.exports = { getWeather };
