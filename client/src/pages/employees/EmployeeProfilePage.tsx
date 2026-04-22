import { useParams } from "react-router-dom";

export function EmployeeProfilePage() {
  const { id } = useParams();
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="font-heading text-2xl">Employee Profile: {id}</h2>
      <p className="mt-2 text-sm text-slate-300">
        Tabs for personal info, work info, documents, payroll, leaves, and performance are scaffolded for integration.
      </p>
    </section>
  );
}
