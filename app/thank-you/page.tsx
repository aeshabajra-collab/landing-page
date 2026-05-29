import Link from "next/link";

export const metadata = {
  title: "Thank You | Aesha Barracharya",
  description:
    "Your consultation request has been received. Check your email and WhatsApp for the next steps.",
};

export default function ThankYouPage() {
  return (
    <main className="section-shell flex min-h-screen items-center py-10">
      <section className="glass-panel accent-ring mx-auto w-full max-w-3xl rounded-[2rem] p-8 text-center sm:p-12">
        <span className="eyebrow">Thank You</span>
        <h1 className="mt-6 text-4xl leading-tight sm:text-5xl">
          Your free consultation request has been received.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl font-sans text-[1rem] leading-7 text-[var(--muted)] sm:text-lg">
          Please check your email and WhatsApp. The next step is confirming your
          consultation time and reviewing your business details before the call.
        </p>

        <div className="mt-8 grid gap-4 text-left sm:grid-cols-3">
          {[
            "Watch for a confirmation message.",
            "Keep your business page, website, or Facebook URL ready.",
            "Come to the call ready to discuss your growth goals.",
          ].map((item) => (
            <div
              key={item}
              className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface-strong)] p-5 font-sans text-sm leading-6 text-[var(--muted)]"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://wa.me/"
            className="rounded-full bg-[#cab8a2] px-6 py-3 font-sans text-sm font-semibold text-[#221d19] shadow-[0_10px_30px_rgba(34,29,25,0.12)] transition hover:bg-[#bea98f]"
          >
            Message on WhatsApp
          </a>
          <Link
            href="/"
            className="rounded-full border border-[#d8cec0] bg-white px-6 py-3 font-sans text-sm font-semibold text-[#221d19] shadow-[0_10px_30px_rgba(34,29,25,0.06)] transition hover:bg-[#f8f4ee]"
          >
            Back to Landing Page
          </Link>
        </div>
      </section>
    </main>
  );
}
