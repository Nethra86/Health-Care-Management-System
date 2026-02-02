const mongoose = require('mongoose');

const healthMetricSchema = mongoose.Schema({
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    weight: Number,
    bloodPressure: String,
    glucose: Number,
    heartRate: Number,
    date: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const HealthMetric = mongoose.model('HealthMetric', healthMetricSchema);
module.exports = HealthMetric;
