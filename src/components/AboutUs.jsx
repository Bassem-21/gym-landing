const details = [
  ["Coached floor", "A trainer can help you choose the right work instead of wandering between machines."],
  ["Built for routine", "Strength, conditioning, mobility, and open-gym blocks make consistency easier."],
  ["Clear progress", "Programs are simple to follow and easy to adjust as your body changes."],
];

export default function AboutOurGym() {
  return (
    <section id="about" className="section section-dark">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="section-kicker">Built for steady progress</span>
            <h2 className="section-title">
              A training floor with standards.
            </h2>
            <p className="section-copy">
              EliteFit is made for people who want to train seriously without
              feeling lost. You get a focused facility, coach-led sessions, and
              practical guidance that turns intention into a weekly routine.
            </p>
          </div>

          <div className="grid grid-cols-3 border-y border-white/12">
            <Stat value="10+" label="Years" />
            <Stat value="15" label="Coaches" />
            <Stat value="08" label="Daily blocks" />
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <div className="relative min-h-[420px] overflow-hidden rounded-md border border-white/10 bg-black lg:col-span-7">
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
              alt="Athlete preparing a barbell in the gym"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,6,0.05),rgba(8,8,6,0.82))]" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="max-w-md text-2xl font-black uppercase leading-none text-white sm:text-4xl">
                No random workouts. No wasted months.
              </div>
            </div>
          </div>

          <div className="grid gap-5 lg:col-span-5">
            {details.map(([title, copy]) => (
              <article
                key={title}
                className="rounded-md border border-white/10 bg-white/[0.04] p-6 transition hover:border-brand-orange/50 hover:bg-white/[0.07]"
              >
                <h3 className="text-sm font-black uppercase tracking-[0.16em] text-white">
                  {title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/58">
                  {copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="border-l border-white/12 px-4 py-5 first:border-l-0 sm:px-7">
      <div className="text-2xl font-black text-brand-orange sm:text-4xl">
        {value}
      </div>
      <div className="mt-2 text-[10px] font-black uppercase tracking-[0.18em] text-white/42">
        {label}
      </div>
    </div>
  );
}
