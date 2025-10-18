const { validationResult } = require('express-validator');
const User = require('../models/User.model');

// Get all users
exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (err) {
        next(err);
    }
};

// Get single user by ID
exports.getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user)
            return res.status(404).json({ message: 'User not found' });
        res.status(200).json(user);
    } catch (err) {
        next(err);
    }
};

// Create a new user
exports.createUser = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
        return res.status(400).json({ errors: errors.array() });

    try {
        const { email, phone } = req.body;

        // Check duplicate email
        const existingEmail = await User.findOne({ email });
        if (existingEmail)
            return res.status(409).json({ message: 'Email already exists' });

        // Check duplicate phone
        const existingPhone = await User.findOne({ phone });
        if (existingPhone)
            return res.status(409).json({ message: 'Phone number already exists' });

        // Create and save user
        const user = new User(req.body);
        await user.save();

        res.status(201).json({
            message: 'User created successfully',
            user
        });
    } catch (err) {
        next(err);
    }
};

exports.updateUser = async (req, res, next) => {
    try {
        const userId = req.params.id;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const {
            name,
            company,
            address
        } = req.body;

        const updateData = {
            ...(name && { name }),
            ...(company && { company }),
            ...(address && { address })
        };

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            updateData,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            message: 'User updated successfully',
            updatedUser
        });
    } catch (err) {
        next(err);
    }
};



exports.deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user)
            return res.status(404).json({ message: 'User not found' });

        res.status(200).json({ message: 'User deleted successfully' });
    } catch (err) {
        next(err);
    }
};
