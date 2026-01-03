
import React from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';

export const Attendance: React.FC = () => {
  const { currentUser, attendance, users } = useApp();

  const filteredAttendance = currentUser?.role === UserRole.ADMIN 
    ? attendance 
    : attendance.filter(a => a.employeeId === currentUser?.employeeId);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Attendance Log</h2>
          <div className="flex space-x-2">
             <button className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Filter By Date</button>
             <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700">Export Report</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Date</th>
                {currentUser?.role === UserRole.ADMIN && <th className="px-6 py-4">Employee</th>}
                <th className="px-6 py-4">Check In</th>
                <th className="px-6 py-4">Check Out</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredAttendance.map((record) => {
                const emp = users.find(u => u.employeeId === record.employeeId);
                return (
                  <tr key={record.id} className="text-sm text-gray-700 hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium">{record.date}</td>
                    {currentUser?.role === UserRole.ADMIN && (
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <img src={emp?.profilePic} className="w-6 h-6 rounded-full mr-2" alt="" />
                          <span>{emp?.fullName}</span>
                        </div>
                      </td>
                    )}
                    <td className="px-6 py-4">{record.checkIn || '-'}</td>
                    <td className="px-6 py-4">{record.checkOut || '-'}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase">
                        {record.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filteredAttendance.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-400 italic">No attendance records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
