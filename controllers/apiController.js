const { getWeather } = require('../services/weatherService');
const { getHeadlines } = require('../services/newsService');
const { createPaymentIntent } = require('../services/paymentService');

async function weatherController(req, res) {
  const { city } = req.query;
  const data = await getWeather(city);
  res.json(data);
}

async function newsController(req, res) {
  const data = await getHeadlines("in");
  res.json(data);
}

async function paymentController(req, res) {
  const { amount } = req.body;
  const data = await createPaymentIntent(amount);
  res.json(data);
}

module.exports = {
  weatherController,
  newsController,
  paymentController
};
