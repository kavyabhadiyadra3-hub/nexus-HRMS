
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';
import { 
  HomeIcon, 
  UsersIcon, 
  ClockIcon, 
  CalendarIcon, 
  CurrencyDollarIcon, 
  UserCircleIcon,
  ArrowLeftOnRectangleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface NavItem {
  name: string;
  icon: any;
  path: string;
  roles?: UserRole[];
}

const navItems: NavItem[] = [
  { name: 'Dashboard', icon: HomeIcon, path: 'dashboard' },
  { name: 'Profile', icon: UserCircleIcon, path: 'profile' },
  { name: 'Attendance', icon: ClockIcon, path: 'attendance' },
  { name: 'Leave Requests', icon: CalendarIcon, path: 'leaves' },
  { name: 'Payroll', icon: CurrencyDollarIcon, path: 'payroll' },
  { name: 'Employees', icon: UsersIcon, path: 'employees', roles: [UserRole.ADMIN] },
];

export const Layout: React.FC<{ activePage: string; onPageChange: (page: string) => void; children: React.ReactNode }> = ({ activePage, onPageChange, children }) => {
  const { currentUser, logout } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!currentUser) return <>{children}</>;

  const filteredNav = navItems.filter(item => !item.roles || item.roles.includes(currentUser.role));

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 md:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r transform transition-transform duration-300 md:relative md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">N</div>
              <span className="text-xl font-bold text-gray-800">Nexus HR</span>
            </div>
            <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
              <XMarkIcon className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {filteredNav.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  onPageChange(item.path);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  activePage === item.path 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <item.icon className={`w-5 h-5 mr-3 ${activePage === item.path ? 'text-indigo-600' : 'text-gray-400'}`} />
                {item.name}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t bg-gray-50">
            <div className="flex items-center p-2 mb-2">
              <img src={currentUser.profilePic} className="w-10 h-10 rounded-full border" alt="" />
              <div className="ml-3 overflow-hidden">
                <p className="text-sm font-semibold text-gray-700 truncate">{currentUser.fullName}</p>
                <p className="text-xs text-gray-500 truncate">{currentUser.role}</p>
              </div>
            </div>
            <button 
              onClick={logout}
              className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              <ArrowLeftOnRectangleIcon className="w-5 h-5 mr-3" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white border-b h-16 flex items-center justify-between px-4 md:px-8">
          <button className="md:hidden p-2 text-gray-600" onClick={() => setSidebarOpen(true)}>
            <Bars3Icon className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold text-gray-800 capitalize">
            {navItems.find(n => n.path === activePage)?.name || 'Dashboard'}
          </h1>
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-gray-700">{currentUser.fullName}</p>
              <p className="text-xs text-gray-500">{currentUser.employeeId}</p>
            </div>
            <img src={currentUser.profilePic} className="w-8 h-8 rounded-full border shadow-sm" alt="" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
