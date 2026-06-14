const faqs = [
  {
    question: "Can beginners join the classes?",
    answer:
      "Yes. Coaches scale every session by fitness level, so beginners can train safely while still making progress.",
  },
  {
    question: "Do I need to book before visiting?",
    answer:
      "Booking is recommended for a trial visit so a coach can meet you, show you around, and suggest the right starting plan.",
  },
  {
    question: "Can I pay monthly?",
    answer:
      "Yes. You can choose monthly access or a 3-month pass if you want a better rate and more consistency.",
  },
  {
    question: "What should I bring for my first session?",
    answer:
      "Bring training clothes, water, and comfortable shoes. The team will guide you through the rest.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section section-charcoal">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start">
          <div>
            <span className="badge-green">QUICK ANSWERS</span>
            <h2 className="mt-5 text-3xl font-extrabold uppercase tracking-[0.12em] md:text-4xl">
              Before You Visit
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              A few practical details to make the first session feel simple,
              clear, and easy to book.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-brand-orange/50 hover:bg-white/10"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold uppercase tracking-[0.08em] text-white">
                  {item.question}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 text-brand-orange transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
