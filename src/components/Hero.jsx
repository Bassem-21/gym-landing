export default function Hero() {
  const whatsappLink =
    "https://wa.me/96170134290?text=Hello%2C%20I%20want%20to%20book%20a%20free%20trial%20session";

  return (
    <section className="hero" id="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="mb-7 flex flex-wrap items-center gap-3">
          <span className="badge-green">OPEN 08:00-22:00</span>
          <span className="rounded-md border border-white/14 px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-white/60">
            Free trial by WhatsApp
          </span>
        </div>

        <h1 className="hero-headline mb-6">
          <span className="text-white">Train hard.</span>
          <br />
          <span className="text-brand-orange">Stay consistent.</span>
          <br />
          <span className="text-white/86">Look different.</span>
        </h1>

        <p className="p-lead mb-8 max-w-2xl text-lg md:text-xl">
          Strength training, conditioning, coaching, and simple programs for
          people who want visible progress without guessing what to do next.
        </p>

        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <a href={whatsappLink} className="btn-primary w-full md:w-auto">
            Book a free trial
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>

          <a href="#about" className="btn-outline w-full md:w-auto">
            <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
            See the gym
          </a>
        </div>

        <div className="grid max-w-3xl grid-cols-3 gap-3 sm:gap-6">
          <div className="stat">
            <div className="stat-num">10+</div>
            <div className="stat-label">Years coaching</div>
          </div>
          <div className="stat">
            <div className="stat-num">08</div>
            <div className="stat-label">Daily classes</div>
          </div>
          <div className="stat">
            <div className="stat-num">1:1</div>
            <div className="stat-label">Coaching plans</div>
          </div>
        </div>
      </div>
    </section>
  );
}
