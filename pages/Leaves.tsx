
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole, LeaveType, LeaveStatus } from '../types';

export const Leaves: React.FC = () => {
  const { currentUser, leaves, applyLeave, approveLeave } = useApp();
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [leaveForm, setLeaveForm] = useState({
    type: LeaveType.PAID,
    startDate: '',
    endDate: '',
    reason: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    applyLeave({
      ...leaveForm,
      employeeId: currentUser.employeeId,
      employeeName: currentUser.fullName
    });
    setShowApplyModal(false);
    setLeaveForm({ type: LeaveType.PAID, startDate: '', endDate: '', reason: '' });
  };

  const filteredLeaves = currentUser?.role === UserRole.ADMIN 
    ? leaves 
    : leaves.filter(l => l.employeeId === currentUser?.employeeId);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Leave Requests</h2>
        {currentUser?.role === UserRole.EMPLOYEE && (
          <button 
            onClick={() => setShowApplyModal(true)}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
          >
            Request Time Off
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Duration</th>
                {currentUser?.role === UserRole.ADMIN && <th className="px-6 py-4">Employee</th>}
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredLeaves.map((leave) => (
                <tr key={leave.id} className="text-sm text-gray-700 hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900">{leave.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-gray-500">From: {leave.startDate}</div>
                    <div className="text-xs text-gray-500">To: {leave.endDate}</div>
                  </td>
                  {currentUser?.role === UserRole.ADMIN && (
                    <td className="px-6 py-4">{leave.employeeName}</td>
                  )}
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] font-bold rounded-full uppercase ${
                      leave.status === LeaveStatus.APPROVED ? 'bg-green-100 text-green-700' :
                      leave.status === LeaveStatus.REJECTED ? 'bg-red-100 text-red-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {leave.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {currentUser?.role === UserRole.ADMIN && leave.status === LeaveStatus.PENDING ? (
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => approveLeave(leave.id, LeaveStatus.APPROVED)}
                          className="text-indigo-600 hover:text-indigo-800 font-medium"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => approveLeave(leave.id, LeaveStatus.REJECTED)}
                          className="text-red-600 hover:text-red-800 font-medium"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-400 text-xs italic">
                        {leave.adminComment || 'No comments'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Overlay */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Request Time Off</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Leave Type</label>
                <select 
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={leaveForm.type}
                  onChange={(e) => setLeaveForm({...leaveForm, type: e.target.value as LeaveType})}
                >
                  <option value={LeaveType.PAID}>Paid Leave</option>
                  <option value={LeaveType.SICK}>Sick Leave</option>
                  <option value={LeaveType.UNPAID}>Unpaid Leave</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                  <input 
                    type="date" 
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={leaveForm.startDate}
                    onChange={(e) => setLeaveForm({...leaveForm, startDate: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                  <input 
                    type="date" 
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={leaveForm.endDate}
                    onChange={(e) => setLeaveForm({...leaveForm, endDate: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                <textarea 
                  required
                  rows={3}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={leaveForm.reason}
                  onChange={(e) => setLeaveForm({...leaveForm, reason: e.target.value})}
                  placeholder="Tell us why you need this time off..."
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowApplyModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
