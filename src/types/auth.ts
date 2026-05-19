export type UserRole = "super_admin" | "admin" | "trainer" | "student";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  studentProfile?: string;
  studentId?: string;
  batch?: string;
}

export const roleDashboardPaths: Record<UserRole, string> = {
  super_admin: "/dashboard/super-admin",
  admin: "/dashboard/admin",
  trainer: "/dashboard/trainer",
  student: "/dashboard/student",
};

export const roleLabels: Record<UserRole, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  trainer: "Trainer",
  student: "Student",
};
