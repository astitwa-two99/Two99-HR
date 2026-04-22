import { employees } from "../../data/mockData";

export function EmployeesPage() {
  return (
    <section className="space-y-4">
      <h2 className="font-heading text-2xl">Employee Directory</h2>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Emp ID</th>
              <th className="p-3">Department</th>
              <th className="p-3">Designation</th>
              <th className="p-3">Join Date</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="border-t border-border">
                <td className="p-3">{emp.name}</td>
                <td className="p-3">{emp.empCode}</td>
                <td className="p-3">{emp.department}</td>
                <td className="p-3">{emp.designation}</td>
                <td className="p-3">{emp.joinDate}</td>
                <td className="p-3">{emp.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
