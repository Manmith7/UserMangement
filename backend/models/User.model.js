const mongoose = require('mongoose');

const GeoSchema = new mongoose.Schema({
  lat: String,
  lng: String
});

const AddressSchema = new mongoose.Schema({
  street: String,
  city: { type: String, required: true },
  zipcode: String,
  geo: GeoSchema
});

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  company: String,
  address: AddressSchema
});

module.exports = mongoose.model('User', UserSchema);
