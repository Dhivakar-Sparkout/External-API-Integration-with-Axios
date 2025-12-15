require('dotenv').config();
const axios = require('axios');

async function getHeadlines(country = "in") {
  try {
    const response = await axios.get(`${process.env.NEWS_BASE_URL}/everything`, {
      params: {
        q: "india",
        sortBy: "publishedAt",
        apiKey: process.env.NEWS_API_KEY
      }
    });

    return response.data.articles;

  } catch (error) {
    console.log(error.response?.data || error.message);
    return { error: "News fetch failed" };
  }
}

module.exports = { getHeadlines };