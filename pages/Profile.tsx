
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';

export const Profile: React.FC = () => {
  const { currentUser, updateProfile } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: currentUser?.fullName || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || '',
    profilePic: currentUser?.profilePic || ''
  });

  if (!currentUser) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      ...currentUser,
      ...formData
    });
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="h-32 bg-indigo-600"></div>
      <div className="px-8 pb-8">
        <div className="relative -mt-16 mb-6 flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="flex items-end">
            <img 
              src={formData.profilePic} 
              className="w-32 h-32 rounded-xl border-4 border-white shadow-md bg-white" 
              alt={currentUser.fullName} 
            />
            <div className="ml-6 mb-2">
              <h2 className="text-2xl font-bold text-gray-800">{currentUser.fullName}</h2>
              <p className="text-gray-500 font-medium">{currentUser.jobTitle} • {currentUser.department}</p>
            </div>
          </div>
          <div className="mt-4 md:mt-0">
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="px-6 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input 
                type="text" 
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              <input 
                type="text" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <input 
                type="text" 
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <button 
                type="submit"
                className="bg-indigo-600 text-white px-8 py-2 rounded-lg font-medium hover:bg-indigo-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Personal Details</h3>
              <div className="space-y-4">
                <DetailRow label="Employee ID" value={currentUser.employeeId} />
                <DetailRow label="Email" value={currentUser.email} />
                <DetailRow label="Phone" value={currentUser.phone} />
                <DetailRow label="Address" value={currentUser.address} />
              </div>
            </section>
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Employment Info</h3>
              <div className="space-y-4">
                <DetailRow label="Department" value={currentUser.department} />
                <DetailRow label="Joining Date" value={currentUser.joinDate} />
                <DetailRow label="Role" value={currentUser.role} />
                <DetailRow label="Salary Tier" value={`${currentUser.salary.currency} ${currentUser.salary.base}/month`} />
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex flex-col">
    <span className="text-xs text-gray-400 font-medium">{label}</span>
    <span className="text-gray-800 font-medium">{value}</span>
  </div>
);
