interface TypographySpec {
  name: string;
  sample: string;
}

export function ProjectTypography({ specs }: { specs: TypographySpec[] }) {
  return (
    <div className="space-y-5">
      {specs.map((spec) => (
        <div
          key={spec.name}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {spec.name}
          </p>
          <p className="text-3xl font-bold tracking-tight sm:text-4xl">
            {spec.sample}
          </p>
        </div>
      ))}
    </div>
  );
}
