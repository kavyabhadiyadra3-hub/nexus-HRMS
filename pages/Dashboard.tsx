
import React, { useState, useEffect } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole, AttendanceStatus, LeaveStatus } from '../types';
import { 
  UsersIcon, 
  CalendarIcon, 
  ClipboardDocumentCheckIcon, 
  SparklesIcon 
} from '@heroicons/react/24/outline';
import { getHRInsights } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export const Dashboard: React.FC = () => {
  const { currentUser, users, leaves, attendance, checkIn, checkOut } = useApp();
  const [insights, setInsights] = useState<string>('Generating AI insights...');
  
  const today = new Date().toISOString().split('T')[0];
  const todayRecord = attendance.find(a => a.employeeId === currentUser?.employeeId && a.date === today);
  const pendingLeaves = leaves.filter(l => l.status === LeaveStatus.PENDING);
  
  const stats = [
    { name: 'Total Employees', value: users.length, icon: UsersIcon, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Today\'s Attendance', value: attendance.filter(a => a.date === today).length, icon: ClipboardDocumentCheckIcon, color: 'text-green-600', bg: 'bg-green-100' },
    { name: 'Pending Leaves', value: pendingLeaves.length, icon: CalendarIcon, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  const attendanceData = [
    { name: 'Mon', count: 12 },
    { name: 'Tue', count: 15 },
    { name: 'Wed', count: 14 },
    { name: 'Thu', count: 13 },
    { name: 'Fri', count: 16 },
  ];

  const leaveDistData = [
    { name: 'Sick', value: 4 },
    { name: 'Paid', value: 8 },
    { name: 'Unpaid', value: 2 },
  ];
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  useEffect(() => {
    const fetchInsights = async () => {
      const dataStr = `Total: ${users.length} employees, Today present: ${stats[1].value}, Pending leaves: ${stats[2].value}`;
      const res = await getHRInsights(dataStr);
      setInsights(res || 'No trends detected yet.');
    };
    if (currentUser?.role === UserRole.ADMIN) {
      fetchInsights();
    }
  }, [currentUser]);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Welcome back, {currentUser?.fullName}!</h2>
          <p className="text-gray-500">Here's what's happening in your workspace today.</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          {currentUser?.role === UserRole.EMPLOYEE && (
            <>
              {!todayRecord ? (
                <button 
                  onClick={() => checkIn(currentUser.employeeId)}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition shadow-sm"
                >
                  Check In
                </button>
              ) : !todayRecord.checkOut ? (
                <button 
                  onClick={() => checkOut(currentUser.employeeId)}
                  className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition shadow-sm"
                >
                  Check Out
                </button>
              ) : (
                <span className="bg-gray-100 text-gray-600 px-6 py-2 rounded-lg font-medium flex items-center">
                  Completed for today
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {/* Admin Stats */}
      {currentUser?.role === UserRole.ADMIN && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div key={stat.name} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
                <div className={`p-3 rounded-lg ${stat.bg} ${stat.color} mr-4`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-6">Attendance Overview (Weekly)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip cursor={{fill: '#f3f4f6'}} />
                    <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
              <h3 className="text-lg font-bold text-gray-800 mb-2">Nexus AI HR Insights</h3>
              <div className="flex-1 overflow-y-auto mt-4 space-y-4">
                 <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-r-lg">
                    <div className="flex items-center mb-2">
                      <SparklesIcon className="w-5 h-5 text-indigo-600 mr-2" />
                      <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">AI Analysis</span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed italic">
                      "{insights}"
                    </p>
                 </div>
                 <div className="flex justify-center items-center h-full">
                    <PieChart width={250} height={250}>
                      <Pie
                        data={leaveDistData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {leaveDistData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                 </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Employee Quick Access */}
      {currentUser?.role === UserRole.EMPLOYEE && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">My Status</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Attendance Today</span>
                <span className={`px-2 py-1 text-xs font-bold rounded-full ${todayRecord ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {todayRecord ? 'Present' : 'Not Marked'}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Leave Balance</span>
                <span className="font-bold text-gray-800">12 Days Remaining</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Next Holiday</span>
                <span className="font-bold text-indigo-600">June 1st - Children's Day</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h3>
             <div className="space-y-6">
                {[
                  { title: 'Clocked In', time: '09:02 AM', icon: ClockIcon, color: 'text-blue-600' },
                  { title: 'Leave Approved', time: 'Yesterday', icon: CalendarIcon, color: 'text-green-600' },
                  { title: 'Payroll Updated', time: '3 days ago', icon: CurrencyDollarIcon, color: 'text-orange-600' },
                ].map((act, i) => (
                  <div key={i} className="flex items-start">
                    <div className={`p-2 rounded-lg bg-gray-100 ${act.color} mr-3`}>
                      <act.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">{act.title}</p>
                      <p className="text-xs text-gray-500">{act.time}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ClockIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);

const CurrencyDollarIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.546 1.16 3.74.905 5.025-.506 1.285-1.41 1.188-3.395-.213-4.588l-3.382-2.89c-1.401-1.193-1.498-3.178-.213-4.588 1.285-1.41 3.48-1.665 5.025-.506l.879.659c.288.216.69.095.86-.265l.327-.68a.704.704 0 0 1 1.258 0l.327.68c.17.36.572.481.86.265l.879-.659c1.546-1.16 3.74-.905 5.025.506 1.285 1.41 1.188 3.395-.213 4.588l-3.382 2.89c-1.401 1.193-1.498 3.178-.213 4.588 1.285 1.41 3.48 1.665 5.025.506l.879.659c.288.216.69.095.86-.265l.327-.68a.704.704 0 0 1 1.258 0l.327.68c.17.36.572.481.86.265l.879-.659c1.546-1.16 3.74-.905 5.025.506 1.285 1.41 1.188 3.395-.213 4.588l-3.382 2.89c-1.401 1.193-1.498 3.178-.213 4.588 1.285 1.41 3.48 1.665 5.025.506l.879.659c.288.216.69.095.86-.265l.327-.68a.704.704 0 0 1 1.258 0l.327.68c.17.36.572.481.86.265l.879-.659c1.546-1.16 3.74-.905 5.025.506 1.285 1.41 1.188 3.395-.213 4.588l-3.382 2.89c-1.401 1.193-1.498 3.178-.213 4.588 1.285 1.41 3.48 1.665 5.025.506" />
  </svg>
);
