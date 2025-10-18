import React from 'react';
import { Link } from 'react-router-dom';

const UserCard = ({ user }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 mb-4 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">{user.name}</h2>
        <span className="text-sm text-gray-500">{user.company}</span>
      </div>
      
      <div className="space-y-1 text-gray-600">
        <p><span className="font-medium text-gray-700">Email:</span> {user.email}</p>
        <p><span className="font-medium text-gray-700">Phone:</span> {user.phone}</p>
      </div>
      
      <Link
        to={`/user/${user._id}`}
        className="inline-block mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
      >
        View Details
      </Link>
    </div>
  );
};

export default UserCard;
