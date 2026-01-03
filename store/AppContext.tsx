
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, UserRole, LeaveRequest, AttendanceRecord, LeaveStatus, LeaveType, AttendanceStatus } from '../types';
import { MOCK_USERS, MOCK_LEAVES, MOCK_ATTENDANCE } from '../constants';

interface AppContextType {
  currentUser: User | null;
  users: User[];
  leaves: LeaveRequest[];
  attendance: AttendanceRecord[];
  login: (email: string) => void;
  signup: (userData: Partial<User>) => void;
  logout: () => void;
  updateProfile: (updatedUser: User) => void;
  applyLeave: (leave: Omit<LeaveRequest, 'id' | 'status' | 'createdAt'>) => void;
  approveLeave: (leaveId: string, status: LeaveStatus, comment?: string) => void;
  checkIn: (employeeId: string) => void;
  checkOut: (employeeId: string) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [leaves, setLeaves] = useState<LeaveRequest[]>(MOCK_LEAVES);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(MOCK_ATTENDANCE);
  const [isLoading, setIsLoading] = useState(false);

  // Persistence (Simulated)
  useEffect(() => {
    const savedUser = localStorage.getItem('nexus_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const login = useCallback((email: string) => {
    setIsLoading(true);
    setTimeout(() => {
      const user = users.find(u => u.email === email);
      if (user) {
        setCurrentUser(user);
        localStorage.setItem('nexus_user', JSON.stringify(user));
      } else {
        alert("User not found. Please sign up.");
      }
      setIsLoading(false);
    }, 800);
  }, [users]);

  const signup = useCallback((userData: Partial<User>) => {
    setIsLoading(true);
    setTimeout(() => {
      const newUser: User = {
        id: `u-${Date.now()}`,
        employeeId: userData.employeeId || `EMP${Math.floor(Math.random() * 1000)}`,
        email: userData.email || '',
        fullName: userData.fullName || 'New User',
        role: userData.role || UserRole.EMPLOYEE,
        profilePic: `https://picsum.photos/seed/${userData.email}/200`,
        jobTitle: userData.role === UserRole.ADMIN ? 'HR Officer' : 'Staff Member',
        department: userData.role === UserRole.ADMIN ? 'Human Resources' : 'Operations',
        joinDate: new Date().toISOString().split('T')[0],
        phone: '+1 000-0000',
        address: 'Set your address',
        salary: { base: 4000, allowance: 500, currency: 'USD' }
      };

      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      localStorage.setItem('nexus_user', JSON.stringify(newUser));
      setIsLoading(false);
    }, 1000);
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('nexus_user');
  }, []);

  const updateProfile = useCallback((updatedUser: User) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    if (currentUser?.id === updatedUser.id) {
      setCurrentUser(updatedUser);
      localStorage.setItem('nexus_user', JSON.stringify(updatedUser));
    }
  }, [currentUser]);

  const applyLeave = useCallback((leaveData: Omit<LeaveRequest, 'id' | 'status' | 'createdAt'>) => {
    const newLeave: LeaveRequest = {
      ...leaveData,
      id: `l-${Date.now()}`,
      status: LeaveStatus.PENDING,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setLeaves(prev => [newLeave, ...prev]);
  }, []);

  const approveLeave = useCallback((leaveId: string, status: LeaveStatus, comment?: string) => {
    setLeaves(prev => prev.map(l => l.id === leaveId ? { ...l, status, adminComment: comment } : l));
  }, []);

  const checkIn = useCallback((employeeId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const newRecord: AttendanceRecord = {
      id: `a-${Date.now()}`,
      employeeId,
      date: today,
      checkIn: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      checkOut: null,
      status: AttendanceStatus.PRESENT
    };
    setAttendance(prev => [newRecord, ...prev]);
  }, []);

  const checkOut = useCallback((employeeId: string) => {
    const today = new Date().toISOString().split('T')[0];
    setAttendance(prev => prev.map(a => 
      a.employeeId === employeeId && a.date === today && !a.checkOut 
        ? { ...a, checkOut: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } 
        : a
    ));
  }, []);

  return (
    <AppContext.Provider value={{
      currentUser, users, leaves, attendance, 
      login, signup, logout, updateProfile, applyLeave, approveLeave,
      checkIn, checkOut, isLoading
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
