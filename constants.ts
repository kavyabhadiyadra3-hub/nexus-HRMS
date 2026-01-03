
import { User, UserRole, LeaveStatus, LeaveType, AttendanceStatus, LeaveRequest, AttendanceRecord } from './types';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    employeeId: 'EMP001',
    email: 'admin@nexus.com',
    fullName: 'Sarah Johnson',
    role: UserRole.ADMIN,
    profilePic: 'https://picsum.photos/seed/sarah/200',
    jobTitle: 'HR Director',
    department: 'Human Resources',
    joinDate: '2022-01-15',
    phone: '+1 555-0101',
    address: '123 Admin Lane, Tech City',
    salary: { base: 8500, allowance: 1500, currency: 'USD' }
  },
  {
    id: '2',
    employeeId: 'EMP002',
    email: 'john@nexus.com',
    fullName: 'John Doe',
    role: UserRole.EMPLOYEE,
    profilePic: 'https://picsum.photos/seed/john/200',
    jobTitle: 'Senior Software Engineer',
    department: 'Engineering',
    joinDate: '2023-03-10',
    phone: '+1 555-0102',
    address: '456 Developer St, Tech City',
    salary: { base: 6000, allowance: 800, currency: 'USD' }
  },
  {
    id: '3',
    employeeId: 'EMP003',
    email: 'jane@nexus.com',
    fullName: 'Jane Smith',
    role: UserRole.EMPLOYEE,
    profilePic: 'https://picsum.photos/seed/jane/200',
    jobTitle: 'Product Designer',
    department: 'Design',
    joinDate: '2023-06-20',
    phone: '+1 555-0103',
    address: '789 Creative Rd, Tech City',
    salary: { base: 5500, allowance: 600, currency: 'USD' }
  }
];

export const MOCK_LEAVES: LeaveRequest[] = [
  {
    id: 'l1',
    employeeId: 'EMP002',
    employeeName: 'John Doe',
    type: LeaveType.PAID,
    startDate: '2024-05-10',
    endDate: '2024-05-12',
    reason: 'Family vacation',
    status: LeaveStatus.PENDING,
    createdAt: '2024-05-01'
  },
  {
    id: 'l2',
    employeeId: 'EMP003',
    employeeName: 'Jane Smith',
    type: LeaveType.SICK,
    startDate: '2024-05-05',
    endDate: '2024-05-06',
    reason: 'Flu',
    status: LeaveStatus.APPROVED,
    adminComment: 'Get well soon!',
    createdAt: '2024-05-04'
  }
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'a1',
    employeeId: 'EMP002',
    date: '2024-05-20',
    checkIn: '09:00 AM',
    checkOut: '05:30 PM',
    status: AttendanceStatus.PRESENT
  },
  {
    id: 'a2',
    employeeId: 'EMP003',
    date: '2024-05-20',
    checkIn: '09:15 AM',
    checkOut: '06:00 PM',
    status: AttendanceStatus.PRESENT
  }
];
