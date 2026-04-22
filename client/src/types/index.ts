export type Role = "ADMIN" | "HR_MANAGER" | "MANAGER" | "EMPLOYEE";

export interface Employee {
  id: string;
  empCode: string;
  name: string;
  department: string;
  designation: string;
  joinDate: string;
  status: "ACTIVE" | "INACTIVE" | "ON_NOTICE";
}
