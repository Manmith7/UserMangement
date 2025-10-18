import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../api/api';

const UserDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await api.get(`/${id}`);
                setUser(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, [id]);

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await api.delete(`/${id}`);
                alert('User deleted successfully');
                navigate('/');
            } catch (err) {
                console.error(err);
                alert('Failed to delete user');
            }
        }
    };

    if (loading) return <p className="text-center mt-10 text-gray-500">Loading...</p>;
    if (!user) return <p className="text-center mt-10 text-red-500">User not found</p>;

    return (
        <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg border border-gray-200">
            <div className="flex justify-between items-center mb-6">
                <Link to="/" className="text-blue-500 font-semibold hover:underline">&larr; Back to Dashboard</Link>
                <div className="flex gap-2">
                    <Link
                        to={`/edit/${user._id}`}
                        state={{ user }}   // pass the user object here
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded font-semibold transition"
                    >
                        Edit
                    </Link>
                    <button
                        onClick={handleDelete}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-semibold transition"
                    >
                        Delete
                    </button>
                </div>
            </div>

            <h1 className="text-3xl font-bold mb-4 text-gray-800">{user.name}</h1>
            <div className="space-y-2 text-gray-700">
                <p><span className="font-semibold">Email:</span> {user.email}</p>
                <p><span className="font-semibold">Phone:</span> {user.phone}</p>
                <p><span className="font-semibold">Company:</span> {user.company}</p>
                <p>
                    <span className="font-semibold">Address:</span> {user.address.street}, {user.address.city}, {user.address.zip}
                </p>
                <p>
                    <span className="font-semibold">Geo:</span> Latitude: {user.address.geo.lat}, Longitude: {user.address.geo.lng}
                </p>
            </div>
        </div>
    );
};

export default UserDetails;
