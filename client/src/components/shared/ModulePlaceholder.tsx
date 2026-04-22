interface ModulePlaceholderProps {
  title: string;
  description: string;
  points: string[];
}

export function ModulePlaceholder({ title, description, points }: ModulePlaceholderProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="font-heading text-2xl">{title}</h2>
      <p className="mt-1 text-sm text-slate-300">{description}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-200">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
    </section>
  );
}
