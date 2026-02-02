const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// Middleware to check auth (placed here for simplicity, ideally separate)
const protect = async (req, res, next) => {
    // In a real app, verify JWT from headers
    // For now, assume patient ID is passed in body as 'patient'
    next();
};

// @route   POST /api/appointments
// @desc    Book an appointment
router.post('/', async (req, res) => {
    const { patient, doctor, date, reason } = req.body;
    try {
        const appointment = await Appointment.create({
            patient,
            doctor,
            date,
            reason
        });
        res.status(201).json(appointment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   GET /api/appointments/:userId
// @desc    Get appointments for a user
router.get('/:userId', async (req, res) => {
    try {
        const appointments = await Appointment.find({ patient: req.params.userId }).sort({ date: 1 });
        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
