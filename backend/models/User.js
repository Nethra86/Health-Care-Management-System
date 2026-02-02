const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        required: true,
        enum: ['patient', 'doctor', 'admin'],
        default: 'patient'
    },
    profilePhoto: { type: String, default: '' },
    address: { type: String, default: '' },
    // Patient Specific
    medicalHistory: { type: String, default: '' },
    bloodType: { type: String, default: '' },
    // Doctor Specific
    specialization: { type: String, default: '' },
    education: { type: String, default: '' },
    hospitalName: { type: String, default: '' },
    availability: { type: String, default: '' } // Simplified for now
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to match password
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;
