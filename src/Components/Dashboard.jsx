import React from 'react';
import { Shield, User, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user.name}!</p>
        </div>
        <button
          onClick={logout}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center mb-2">
            <Shield className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="font-semibold text-blue-800">Secure Access</h3>
          </div>
          <p className="text-blue-700 text-sm">
            You've successfully authenticated and can access protected content.
          </p>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center mb-2">
            <User className="w-5 h-5 text-green-600 mr-2" />
            <h3 className="font-semibold text-green-800">Profile</h3>
          </div>
          <p className="text-green-700 text-sm">Email: {user.email}</p>
          <p className="text-green-700 text-sm">ID: #{user.id}</p>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="flex items-center mb-2">
            <Lock className="w-5 h-5 text-purple-600 mr-2" />
            <h3 className="font-semibold text-purple-800">Protected Route</h3>
          </div>
          <p className="text-purple-700 text-sm">
            This content is only visible to authenticated users.
          </p>
        </div>
      </div>

      <div className="mt-8 bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-gray-800 mb-2">Session Information</h3>
        <div className="text-sm text-gray-600">
          <p>Logged in as: <span className="font-medium">{user.name}</span></p>
          <p>Session started: <span className="font-medium">{new Date().toLocaleString()}</span></p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
