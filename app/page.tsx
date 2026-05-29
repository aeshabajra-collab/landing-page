import Benefits from "@/components/Benefits";
import CTAForm from "@/components/CTAForm";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Urgency from "@/components/Urgency";

const benefits = [
  "Understand what is not working in your current marketing",
  "Get a customized marketing plan for your business",
  "Know how to improve your online visibility",
  "Get clear ideas to generate better inquiries",
  "Stop guessing what to post, boost, or promote",
];

const process = [
  {
    step: "Step 1",
    text: "Fill out the short form with your business details.",
  },
  {
    step: "Step 2",
    text: "We review your business, page, website, or current online presence.",
  },
  {
    step: "Step 3",
    text: "You join a 1:1 call and get a customized marketing plan for your business.",
  },
];

export default function Home() {
  return (
    <main className="pb-16">
      <Hero
        headline="Get a Customized Digital Marketing Plan for Your Business"
        subheadline="Book a free 1:1 consultation call and understand what your business should do next to get more visibility, inquiries, and growth."
        ctaText="Book Free Consultation"
      />

      <Problem
        title="This free consultation is for business owners who are struggling to grow online."
        description="If your posts, ads, or page are not bringing enough customers, this call will help you find a clearer direction."
      />

      <Benefits benefits={benefits} process={process} />

      <Urgency />

      <section id="booking" className="section-shell pt-6">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-panel rounded-[2rem] p-8 sm:p-10">
            <span className="eyebrow">Book the Call</span>
            <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">
              Get a free 1:1 consultation for your business.
            </h2>
            <div className="mt-5 space-y-4 font-sans text-[1rem] leading-7 text-[var(--muted)]">
              <p>
                We will look at your current marketing and give you a customized
                strategy based on your business.
              </p>
              <p>No long explanation.</p>
              <p>No confusion.</p>
              <p>Just clear next steps for your business growth.</p>
            </div>
          </div>

          <CTAForm ctaText="Book Free Consultation" />
        </div>
      </section>
    </main>
  );
}
