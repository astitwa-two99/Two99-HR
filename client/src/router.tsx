import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { ForgotPasswordPage } from "./pages/auth/ForgotPasswordPage";
import { LoginPage } from "./pages/auth/LoginPage";
import { AttendanceDailyPage } from "./pages/attendance/AttendanceDailyPage";
import { LeaveManagementPage } from "./pages/attendance/LeaveManagementPage";
import { DashboardPage } from "./pages/dashboard/DashboardPage";
import { EmployeeFormPage } from "./pages/employees/EmployeeFormPage";
import { EmployeeProfilePage } from "./pages/employees/EmployeeProfilePage";
import { EmployeesPage } from "./pages/employees/EmployeesPage";
import { AppraisalsPage } from "./pages/performance/AppraisalsPage";
import { GoalsPage } from "./pages/performance/GoalsPage";
import { PayrollRunPage } from "./pages/payroll/PayrollRunPage";
import { PayslipsPage } from "./pages/payroll/PayslipsPage";
import { SalaryStructuresPage } from "./pages/payroll/SalaryStructuresPage";
import { ApplicantsPage } from "./pages/recruitment/ApplicantsPage";
import { JobsPage } from "./pages/recruitment/JobsPage";
import { ReportsPage } from "./pages/reports/ReportsPage";
import { SettingsPage } from "./pages/settings/SettingsPage";
import { TrainingPage } from "./pages/training/TrainingPage";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  { path: "/forgot-password", element: <ForgotPasswordPage /> },
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "employees", element: <EmployeesPage /> },
      { path: "employees/new", element: <EmployeeFormPage /> },
      { path: "employees/:id", element: <EmployeeProfilePage /> },
      { path: "employees/:id/edit", element: <EmployeeFormPage /> },
      { path: "attendance/daily", element: <AttendanceDailyPage /> },
      { path: "attendance/leaves", element: <LeaveManagementPage /> },
      { path: "payroll/run", element: <PayrollRunPage /> },
      { path: "payroll/structures", element: <SalaryStructuresPage /> },
      { path: "payroll/payslips", element: <PayslipsPage /> },
      { path: "recruitment/jobs", element: <JobsPage /> },
      { path: "recruitment/applicants", element: <ApplicantsPage /> },
      { path: "performance/goals", element: <GoalsPage /> },
      { path: "performance/appraisals", element: <AppraisalsPage /> },
      { path: "training", element: <TrainingPage /> },
      { path: "reports", element: <ReportsPage /> },
      { path: "settings", element: <SettingsPage /> }
    ]
  }
]);
