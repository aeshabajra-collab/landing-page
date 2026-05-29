import Image from "next/image";

type HeroProps = {
  headline: string;
  subheadline: string;
  ctaText: string;
};

export default function Hero({ headline, subheadline, ctaText }: HeroProps) {
  return (
    <section className="section-shell pt-6 sm:pt-8">
      <div className="glass-panel relative overflow-hidden rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-warm)] to-transparent" />
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="flex items-center gap-4">
              <div className="rounded-[1.25rem] border border-[var(--line)] bg-white/80 p-2 shadow-[0_10px_30px_rgba(34,29,25,0.06)]">
                <Image
                  src="/logo.png"
                  alt="Aesha Barracharya logo"
                  width={72}
                  height={72}
                  className="h-[72px] w-[72px] object-contain"
                  priority
                />
              </div>
              <span className="eyebrow">Free 1:1 Digital Marketing Consultation</span>
            </div>
            <h1 className="mt-6 max-w-4xl text-4xl leading-none tracking-[-0.03em] sm:text-5xl lg:text-7xl">
              {headline}
            </h1>
            <p className="mt-6 max-w-2xl font-sans text-[1rem] leading-7 text-[var(--muted)] sm:text-lg">
              {subheadline}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                "Free call",
                "Custom marketing plan",
                "Clear next steps",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[1rem] border border-[var(--line)] bg-white/75 px-4 py-3 font-sans text-sm font-semibold text-[var(--foreground)]"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#booking"
                className="inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 font-sans text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:opacity-95 sm:w-auto"
              >
                {ctaText}
              </a>
              <p className="font-sans text-sm text-[var(--muted)]">
                For business owners who want more visibility, inquiries, and growth.
              </p>
            </div>
          </div>

          <div className="accent-ring rounded-[2rem] bg-[linear-gradient(145deg,rgba(255,255,255,0.82),rgba(232,223,211,0.92))] p-6 sm:p-8">
            <div className="rounded-[1.5rem] border border-[var(--line)] bg-[rgba(255,255,255,0.86)] p-6 sm:p-7">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                What This Is About
              </p>
              <h2 className="mt-4 text-2xl leading-tight text-[var(--foreground)] sm:text-3xl">
                A free consultation to show your business what to do next in marketing.
              </h2>
              <div className="mt-6 space-y-3">
                {[
                  "We review your current online presence.",
                  "We identify what is not working.",
                  "You get a customized marketing plan.",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[1rem] border border-[var(--line)] bg-white px-4 py-3 font-sans text-sm leading-6 text-[var(--foreground)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
