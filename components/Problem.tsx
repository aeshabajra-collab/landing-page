type ProblemProps = {
  title: string;
  description: string;
};

export default function Problem({ title, description }: ProblemProps) {
  return (
    <section className="section-shell pt-6">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-[var(--line)] bg-[rgba(255,255,255,0.55)] p-8 sm:p-10">
          <span className="eyebrow">Who This Is For</span>
          <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">{title}</h2>
        </div>

        <div className="glass-panel rounded-[2rem] p-8 sm:p-10">
          <p className="font-sans text-[1rem] leading-7 text-[var(--muted)] sm:text-lg">
            {description}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              "Low online visibility",
              "Unclear marketing direction",
              "Inquiries not improving",
              "Content decisions feel like guesswork",
            ].map((pain) => (
              <div
                key={pain}
                className="rounded-[1.25rem] border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-4 font-sans text-sm text-[var(--foreground)]"
              >
                {pain}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
