type BenefitsProps = {
  benefits: string[];
  process: Array<{
    step: string;
    text: string;
  }>;
};

export default function Benefits({ benefits, process }: BenefitsProps) {
  return (
    <section className="section-shell pt-6">
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="glass-panel rounded-[2rem] p-8 sm:p-10">
          <span className="eyebrow">How You Benefit</span>
          <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">
            What you will walk away with from this consultation
          </h2>
          <div className="mt-8 grid gap-4">
            {benefits.map((benefit, index) => (
              <div
                key={benefit}
                className="flex gap-4 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface-strong)] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-sans text-sm font-semibold text-[var(--accent)]">
                  0{index + 1}
                </div>
                <p className="font-sans text-[0.98rem] leading-7 text-[var(--foreground)]">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-[var(--line)] bg-[rgba(255,255,255,0.62)] p-8 sm:p-10">
          <span className="eyebrow">Process of This Consultation</span>
          <div className="mt-6 space-y-4">
            {process.map((item) => (
              <div
                key={item.step}
                className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface-strong)] p-5"
              >
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                  {item.step}
                </p>
                <p className="mt-2 font-sans text-[0.98rem] leading-7 text-[var(--foreground)]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
