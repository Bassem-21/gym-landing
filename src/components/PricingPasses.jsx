// src/components/PricingPasses.jsx
import { useMemo, useRef, useState } from "react";

export default function PricingPasses() {
  const plans = useMemo(
    () => [
      {
        id: "single",
        name: "SINGLE",
        monthly: 40,
        quarterly: 105,
        note: "Best for flexible solo training",
        features: [
          "Full access to gym equipment",
          "Flexible training schedule",
          "Supportive training environment",
          "Beginner-friendly access",
        ],
      },
      {
        id: "siblings",
        name: "SIBLINGS",
        monthly: 70,
        quarterly: 180,
        note: "Shared access for two family members",
        features: [
          "More affordable shared membership",
          "Flexible workout hours",
          "Train together and stay motivated",
          "Same support as individual access",
        ],
      },
      {
        id: "personal",
        name: "PERSONAL TRAINING",
        monthly: 180,
        quarterly: 480,
        note: "Focused coaching for specific goals",
        features: [
          "1-on-1 coaching sessions",
          "Personalized workout plans",
          "Technique correction and guidance",
          "Goal-based progress tracking",
        ],
      },
      {
        id: "premium",
        name: "PREMIUM PASS",
        monthly: 149,
        quarterly: 405,
        note: "Most complete training experience",
        popular: true,
        features: [
          "Full gym and class access",
          "Priority booking for sessions",
          "Nutrition guidance included",
          "Premium support and follow-up",
        ],
      },
    ],
    []
  );

  const [billing, setBilling] = useState("monthly");
  const [mobileDot, setMobileDot] = useState(0);
  const scrollerRef = useRef(null);
  const whatsappBase =
    "https://wa.me/96170134290?text=Hello%2C%20I%20want%20to%20buy%20a%20gym%20pass";

  const onMobileScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;

    const cardW = el.clientWidth * 0.86;
    const i = Math.round(el.scrollLeft / cardW);
    setMobileDot(Math.max(0, Math.min(plans.length - 1, i)));
  };

  return (
    <section id="pricing" className="section section-dark">
      <div className="container-page">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <span className="section-kicker">Membership options</span>
            <h2 className="section-title">Choose the pace. Start today.</h2>
          </div>
          <p className="section-copy md:ml-auto">
            Simple passes for solo training, shared access, or coaching-heavy
            progress. Book through WhatsApp and we will set up the right start.
          </p>
        </div>

        <div className="mt-9 flex flex-col items-start gap-3 md:items-end">
          <div className="inline-flex items-center justify-center rounded-md border border-white/10 bg-white/[0.04] p-1 text-xs font-black uppercase tracking-[0.12em] text-white/55">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={[
                "rounded-sm px-5 py-2 transition",
                billing === "monthly"
                  ? "bg-brand-orange text-black"
                  : "hover:text-white",
              ].join(" ")}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("quarterly")}
              className={[
                "rounded-sm px-5 py-2 transition",
                billing === "quarterly"
                  ? "bg-brand-orange text-black"
                  : "hover:text-white",
              ].join(" ")}
            >
              3 Months
            </button>
          </div>
          <p className="text-xs uppercase tracking-[0.14em] text-white/40">
            3-month passes reward consistency with a better rate
          </p>
        </div>

        <div className="mt-10 hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {plans.map((p) => (
            <PlanCard
              key={p.id}
              plan={p}
              billing={billing}
              whatsappBase={whatsappBase}
            />
          ))}
        </div>

        <div className="mt-10 md:hidden">
          <div
            ref={scrollerRef}
            onScroll={onMobileScroll}
            className="
              hide-scrollbar
              flex gap-4 overflow-x-auto pb-4
              snap-x snap-mandatory
              [-ms-overflow-style:none] [scrollbar-width:none]
            "
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <style>{`
              .hide-scrollbar::-webkit-scrollbar { display:none; }
            `}</style>

            {plans.map((p) => (
              <div
                key={p.id}
                className="snap-start shrink-0 w-[86%] min-w-[86%]"
              >
                <PlanCard
                  plan={p}
                  billing={billing}
                  whatsappBase={whatsappBase}
                />
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-center gap-2">
            {plans.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  const el = scrollerRef.current;
                  if (!el) return;
                  const cardW = el.clientWidth * 0.86;
                  el.scrollTo({ left: i * cardW, behavior: "smooth" });
                  setMobileDot(i);
                }}
                aria-label={`Go to plan ${i + 1}`}
                className={[
                  "h-1.5 rounded-full transition",
                  i === mobileDot ? "w-6 bg-white/70" : "w-3 bg-white/20",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan, billing, whatsappBase }) {
  const price = billing === "monthly" ? plan.monthly : plan.quarterly;
  const monthlyEquivalent =
    billing === "quarterly" ? Math.round(plan.quarterly / 3) : plan.monthly;
  const billingLabel = billing === "monthly" ? "monthly" : "3-month";
  const whatsappLink = `${whatsappBase}%3A%20${encodeURIComponent(
    `${plan.name} ${billingLabel} pass`
  )}`;

  return (
    <article
      className={[
        "relative flex h-full min-h-[430px] flex-col overflow-hidden rounded-md border px-5 py-8 transition duration-300 xl:px-6",
        "hover:-translate-y-1 hover:border-brand-orange/60 hover:shadow-[0_24px_70px_rgba(0,0,0,0.35)]",
        plan.popular
          ? "border-brand-orange/70 bg-[linear-gradient(180deg,rgba(255,106,26,0.18),rgba(255,255,255,0.045))]"
          : "border-white/10 bg-white/[0.04]",
      ].join(" ")}
    >
      {plan.popular && (
        <div className="absolute right-4 top-4 rounded-sm bg-brand-orange px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-black">
          Popular
        </div>
      )}

      <div className="text-xs tracking-[0.16em] uppercase text-white/70 font-black xl:tracking-[0.22em]">
        {plan.name}
      </div>

      <p className="mx-auto mt-3 min-h-10 max-w-xs text-sm leading-relaxed text-white/50">
        {plan.note}
      </p>

      <div className="mt-5 flex items-end gap-1">
        <div className="text-5xl font-black text-white xl:text-6xl">{price}</div>
        <div className="pb-2 text-white/70 font-black">$</div>
        <div className="pb-2 text-[10px] tracking-[0.18em] uppercase text-white/40">
          {billing === "monthly" ? "/mo" : "/3 mo"}
        </div>
      </div>

      {billing === "quarterly" && (
        <div className="mt-2 text-xs text-brand-orange">
          About ${monthlyEquivalent}/month
        </div>
      )}

      <div className="mt-6 mx-auto max-w-sm space-y-3 text-left">
        {plan.features.map((f) => (
          <div key={f} className="flex items-start gap-3 text-sm text-white/58">
            <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 rounded-full border border-brand-orange/40 text-brand-orange items-center justify-center text-[10px]">
              &#10003;
            </span>
            <span className="leading-relaxed">{f}</span>
          </div>
        ))}
      </div>

      <div className="flex-1" />

      <a
        href={whatsappLink}
        className={[
          "mt-8 inline-flex items-center justify-center rounded-md px-5 py-3 text-xs font-black uppercase tracking-[0.12em] transition xl:px-8 xl:tracking-[0.16em]",
          plan.popular
            ? "bg-brand-orange text-black shadow-[0_14px_30px_rgba(0,0,0,0.35)] hover:brightness-110"
            : "border border-white/16 text-white hover:bg-white/8",
        ].join(" ")}
      >
        PURCHASE NOW
      </a>
    </article>
  );
}
