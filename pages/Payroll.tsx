
import React from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';

export const Payroll: React.FC = () => {
  const { currentUser, users } = useApp();

  return (
    <div className="space-y-6">
      {currentUser?.role === UserRole.EMPLOYEE ? (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">My Salary Details</h2>
              <p className="text-gray-500">Current Month: May 2024</p>
            </div>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm">Download Last Payslip</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-indigo-50 rounded-xl">
              <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Base Pay</p>
              <p className="text-3xl font-bold text-indigo-900">{currentUser.salary.currency} {currentUser.salary.base}</p>
            </div>
            <div className="p-6 bg-green-50 rounded-xl">
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Allowances</p>
              <p className="text-3xl font-bold text-green-900">{currentUser.salary.currency} {currentUser.salary.allowance}</p>
            </div>
            <div className="p-6 bg-orange-50 rounded-xl">
              <p className="text-xs font-bold text-orange-600 uppercase tracking-widest mb-1">Est. Tax / Deductions</p>
              <p className="text-3xl font-bold text-orange-900">{currentUser.salary.currency} 840</p>
            </div>
          </div>

          <div className="mt-10 border-t pt-8">
             <h3 className="text-lg font-bold text-gray-800 mb-4">Payment History</h3>
             <div className="space-y-3">
               {['April 2024', 'March 2024', 'February 2024'].map(m => (
                 <div key={m} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">{m}</span>
                    <span className="text-gray-900 font-bold">$6,200.00</span>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-bold uppercase">Paid</span>
                 </div>
               ))}
             </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-800">Organization Payroll Control</h2>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700">Run Monthly Payroll</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Employee</th>
                  <th className="px-6 py-4">Base Salary</th>
                  <th className="px-6 py-4">Allowances</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((u) => (
                  <tr key={u.id} className="text-sm text-gray-700">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <img src={u.profilePic} className="w-8 h-8 rounded-full mr-3 border" alt="" />
                        <div>
                          <p className="font-semibold text-gray-900">{u.fullName}</p>
                          <p className="text-xs text-gray-500">{u.employeeId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium">{u.salary.currency} {u.salary.base}</td>
                    <td className="px-6 py-4 text-green-600 font-medium">{u.salary.allowance}</td>
                    <td className="px-6 py-4">
                       <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs uppercase font-bold">Pending</span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-indigo-600 hover:text-indigo-800 text-xs font-bold uppercase">Update Structure</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
