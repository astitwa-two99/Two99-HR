import type { Employee } from "../types";

export const kpiData = [
  { label: "Total Employees", value: "142" },
  { label: "Present Today", value: "127" },
  { label: "On Leave", value: "9" },
  { label: "Open Positions", value: "14" }
];

export const employees: Employee[] = [
  { id: "1", empCode: "TWO99-001", name: "Aarav Sharma", department: "Engineering", designation: "Frontend Engineer", joinDate: "2024-02-10", status: "ACTIVE" },
  { id: "2", empCode: "TWO99-002", name: "Diya Nair", department: "Marketing", designation: "Marketing Lead", joinDate: "2023-08-15", status: "ACTIVE" },
  { id: "3", empCode: "TWO99-003", name: "Kabir Mehta", department: "Operations", designation: "Operations Analyst", joinDate: "2024-11-01", status: "ON_NOTICE" }
];

export const activity = [
  "HR approved leave for Priya (10:21 AM)",
  "Payroll run completed for Mar 2026 (9:45 AM)",
  "Job posting created: Senior Designer (9:02 AM)",
  "Employee TWO99-041 added (Yesterday)"
];
