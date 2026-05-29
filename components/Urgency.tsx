export default function Urgency() {
  return (
    <section className="section-shell pt-6">
      <div className="accent-ring overflow-hidden rounded-[2rem] bg-[var(--accent)] px-8 py-10 text-white sm:px-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="eyebrow border-white/15 bg-white/10 text-white/75">
              Limited Consultation Slots
            </span>
            <h2 className="mt-5 max-w-3xl text-3xl leading-tight sm:text-4xl">
              Free strategy calls are kept limited so each business gets a
              proper review before the consultation.
            </h2>
            <p className="mt-4 max-w-2xl font-sans text-[1rem] leading-7 text-white/75">
              If you want a customized marketing plan for your business, fill
              out the form now and secure your consultation request.
            </p>
          </div>

          <a
            href="#booking"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-sans text-sm font-semibold text-[var(--accent)] transition hover:-translate-y-0.5"
          >
            Book Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
