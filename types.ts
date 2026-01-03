
export enum UserRole {
  ADMIN = 'ADMIN',
  EMPLOYEE = 'EMPLOYEE'
}

export enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum LeaveType {
  PAID = 'PAID',
  SICK = 'SICK',
  UNPAID = 'UNPAID'
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  HALF_DAY = 'HALF_DAY',
  LEAVE = 'LEAVE'
}

export interface User {
  id: string;
  employeeId: string;
  email: string;
  fullName: string;
  role: UserRole;
  profilePic?: string;
  jobTitle: string;
  department: string;
  joinDate: string;
  phone: string;
  address: string;
  salary: {
    base: number;
    allowance: number;
    currency: string;
  };
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  adminComment?: string;
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  status: AttendanceStatus;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  month: string;
  year: number;
  grossPay: number;
  deductions: number;
  netPay: number;
  status: 'PAID' | 'PENDING';
}

export interface DashboardStats {
  totalEmployees: number;
  activeLeaves: number;
  todayAttendance: number;
  pendingApprovals: number;
}
