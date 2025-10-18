import React from 'react';
import { api } from '../api/api';
import { useNavigate, useLocation } from 'react-router-dom';

const UserForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const existingUser = location.state?.user;

  const [form, setForm] = React.useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    address: { street: '', city: '', zip: '', geo: { lat: '', lng: '' } }
  });

  const [loadingGeo, setLoadingGeo] = React.useState(false);

  React.useEffect(() => {
    if (existingUser) {
      setForm(existingUser);
    } else if ('geolocation' in navigator) {
      setLoadingGeo(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setForm(prev => ({
            ...prev,
            address: {
              ...prev.address,
              geo: {
                lat: position.coords.latitude,
                lng: position.coords.longitude
              }
            }
          }));
          setLoadingGeo(false);
        },
        () => setLoadingGeo(false),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    }
  }, [existingUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('address.')) {
      const key = name.split('.')[1];
      setForm(prev => ({ ...prev, address: { ...prev.address, [key]: value } }));
    } else if (name.includes('geo.')) {
      const key = name.split('.')[1];
      setForm(prev => ({
        ...prev,
        address: { ...prev.address, geo: { ...prev.address.geo, [key]: value } }
      }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        address: {
          ...form.address,
          geo: {
            lat: form.address.geo?.lat || 0,
            lng: form.address.geo?.lng || 0
          }
        }
      };

      if (existingUser && existingUser._id) {
        await api.put(`/${existingUser._id}`, payload);
      } else {
        await api.post('/', payload);
      }

      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-8 p-6 bg-white shadow-lg rounded-xl border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{existingUser ? 'Edit User' : 'Create User'}</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          readOnly={!!existingUser}
          className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            existingUser ? 'bg-gray-100 cursor-not-allowed border-gray-300' : 'border-gray-300'
          }`}
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          readOnly={!!existingUser}
          className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            existingUser ? 'bg-gray-100 cursor-not-allowed border-gray-300' : 'border-gray-300'
          }`}
        />
        <input
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Company"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <div className="space-y-2">
          <label className="font-semibold text-gray-700">Address</label>
          <input
            name="address.street"
            value={form.address?.street}
            onChange={handleChange}
            placeholder="Street"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <div className="flex gap-2">
            <input
              name="address.city"
              value={form.address?.city}
              onChange={handleChange}
              placeholder="City"
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              name="address.zip"
              value={form.address?.zip}
              onChange={handleChange}
              placeholder="Zip Code"
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
        >
          {existingUser ? 'Update User' : 'Create User'}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
