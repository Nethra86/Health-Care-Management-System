const User = require('../models/User');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                profilePhoto: user.profilePhoto,
                address: user.address,
                medicalHistory: user.medicalHistory,
                bloodType: user.bloodType,
                specialization: user.specialization,
                education: user.education,
                hospitalName: user.hospitalName,
                availability: user.availability
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            user.profilePhoto = req.body.profilePhoto || user.profilePhoto;
            user.address = req.body.address || user.address;

            if (user.role === 'patient') {
                user.medicalHistory = req.body.medicalHistory || user.medicalHistory;
                user.bloodType = req.body.bloodType || user.bloodType;
            } else if (user.role === 'doctor') {
                user.specialization = req.body.specialization || user.specialization;
                user.education = req.body.education || user.education;
                user.hospitalName = req.body.hospitalName || user.hospitalName;
                user.availability = req.body.availability || user.availability;
            }

            if (req.body.password) {
                user.password = req.body.password;
            }

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                profilePhoto: updatedUser.profilePhoto,
                address: updatedUser.address,
                medicalHistory: updatedUser.medicalHistory,
                bloodType: updatedUser.bloodType,
                specialization: updatedUser.specialization,
                education: updatedUser.education,
                hospitalName: updatedUser.hospitalName,
                availability: updatedUser.availability
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getUserProfile,
    updateUserProfile
};
