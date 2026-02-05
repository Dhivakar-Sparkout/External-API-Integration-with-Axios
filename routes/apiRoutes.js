const express = require('express');
const router = express.Router();

const {
  weatherController,
  newsController,
  paymentController
} = require('../controllers/apiController');

// GET Weather
router.get('/weather', weatherController);

// GET News
router.get('/news', newsController);

// POST Payment
router.post('/payment', paymentController);

router.update('/payment', paymentController);
router.delete('/payment', paymentController);

module.exports = router;
