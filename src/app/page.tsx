export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <section className="w-full max-w-xl rounded-xl border border-border bg-surface p-8">
        <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
          Verdict
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Code ownership, verified.
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Automated micro-vivas for GitHub repositories. Assessment and
          practice sessions share one typed contract from the analyzer through
          the verdict.
        </p>
      </section>
    </main>
  );
}
