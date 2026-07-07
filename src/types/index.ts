export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'FACULTY' | 'STUDENT' | 'CLUB_COORDINATOR';
export type UserStatus = 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'DEACTIVATED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  avatar?: string;
  phone?: string;
  emailVerified: boolean;
  createdAt: string;
  student?: StudentProfile;
  faculty?: FacultyProfile;
}

export interface StudentProfile {
  enrollmentNo?: string;
  departmentId?: string;
  department?: Department;
  semester?: number;
  batch?: string;
  cgpa?: number;
}

export interface FacultyProfile {
  employeeId?: string;
  departmentId?: string;
  department?: Department;
  designation?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
