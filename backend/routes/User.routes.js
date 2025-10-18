const express = require('express');
const { body } = require('express-validator');
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/User.controller');

const router = express.Router();

const userValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone')
    .trim()
    .isMobilePhone()
    .withMessage('Valid phone number is required'),
  body('company').trim().notEmpty().withMessage('Company name is required'),
  body('address.street').trim().notEmpty().withMessage('Street is required'),
  body('address.city').trim().notEmpty().withMessage('City is required'),
  body('address.zip').trim().notEmpty().withMessage('Zip code is required'),
  body('address.geo.lat')
    .isNumeric()
    .withMessage('Latitude must be a number'),
  body('address.geo.lng')
    .isNumeric()
    .withMessage('Longitude must be a number')
];
const userValidationUpdate = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('company').trim().notEmpty().withMessage('Company name is required'),
  body('address.street').trim().notEmpty().withMessage('Street is required'),
  body('address.city').trim().notEmpty().withMessage('City is required'),
  body('address.zip').trim().notEmpty().withMessage('Zip code is required'),
  body('address.geo.lat')
    .isNumeric()
    .withMessage('Latitude must be a number'),
  body('address.geo.lng')
    .isNumeric()
    .withMessage('Longitude must be a number')
];

// Routes
router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', userValidation, createUser);
router.put('/:id', userValidationUpdate, updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
