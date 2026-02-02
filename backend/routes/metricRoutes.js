const express = require('express');
const router = express.Router();
const HealthMetric = require('../models/HealthMetric');

// @route   POST /api/metrics
// @desc    Log a health metric
router.post('/', async (req, res) => {
    const { patient, weight, bloodPressure, glucose, heartRate, date } = req.body;
    try {
        const metric = await HealthMetric.create({
            patient,
            weight,
            bloodPressure,
            glucose,
            heartRate,
            date: date || undefined
        });
        res.status(201).json(metric);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   GET /api/metrics/:userId
// @desc    Get health history for a user
router.get('/:userId', async (req, res) => {
    try {
        const metrics = await HealthMetric.find({ patient: req.params.userId }).sort({ date: -1 });
        res.json(metrics);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
