const express = require('express');
const Session = require('../models/Session');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, email, service, time, message } = req.body;
    const booking = new Session({ name, email, service, time, message });
    await booking.save();
    res.status(201).json({ success: true, message: 'Booking confirmed. Our counselor will follow up soon.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Unable to save booking. Please try again later.' });
  }
});

module.exports = router;
