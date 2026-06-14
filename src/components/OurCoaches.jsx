import { useMemo, useState } from "react";

export default function OurCoaches() {
  const coaches = useMemo(
    () => [
      {
        name: "Marcus Rodriguez",
        role: "Strength & Conditioning",
        focus: "Powerlifting, hypertrophy, barbell technique",
        bio: "Builds simple strength systems for members who want visible progress without overcomplicating the week.",
        img: "https://images.unsplash.com/photo-1541534401786-2077eed87a6f?q=80&w=1200&auto=format&fit=crop",
      },
      {
        name: "Sarah Chen",
        role: "CrossFit & HIIT",
        focus: "Conditioning, intervals, fat loss",
        bio: "Keeps sessions intense, controlled, and scalable so beginners and advanced athletes can train side by side.",
        img: "https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1200&auto=format&fit=crop",
      },
      {
        name: "David Thompson",
        role: "Sports Performance",
        focus: "Speed, athletic movement, injury prevention",
        bio: "Connects gym work to performance with smart progressions, mobility, and movement quality.",
        img: "https://images.unsplash.com/photo-1550345332-09e3ac987658?q=80&w=1200&auto=format&fit=crop",
      },
      {
        name: "Nina Patel",
        role: "Nutrition & Wellness",
        focus: "Nutrition habits, recovery, consistency",
        bio: "Helps members create habits that support training outside the gym, from food choices to recovery.",
        img: "https://images.unsplash.com/photo-1550525811-e5869dd03032?q=80&w=1200&auto=format&fit=crop",
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const featured = coaches[active];

  return (
    <section id="coaches" className="section section-dark">
      <div className="container-page">
        <div className="grid gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-end">
          <div>
            <span className="section-kicker">Our coaches</span>
            <h2 className="section-title">Guidance without the guesswork.</h2>
          </div>
          <p className="section-copy md:ml-auto">
            Meet the people who shape the training floor: form checks, smarter
            sessions, and clear next steps when you need direction.
          </p>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-md border border-white/10 bg-white/[0.035] lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-[420px] lg:min-h-[560px]">
            <img
              src={featured.img}
              alt={featured.name}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,6,0.08),rgba(8,8,6,0.9))]" />

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="max-w-xl">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange">
                  Featured coach
                </p>
                <h3 className="mt-3 text-3xl font-black uppercase leading-none text-white sm:text-4xl">
                  {featured.name}
                </h3>
                <p className="mt-2 text-sm font-black uppercase tracking-[0.12em] text-brand-green">
                  {featured.role}
                </p>
                <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/68">
                  {featured.bio}
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/10 border-t border-white/10 lg:border-l lg:border-t-0">
            {coaches.map((coach, index) => {
              const isActive = index === active;

              return (
                <button
                  key={coach.name}
                  type="button"
                  onClick={() => setActive(index)}
                  className={[
                    "grid w-full grid-cols-[64px_1fr] gap-4 p-5 text-left transition sm:grid-cols-[84px_1fr]",
                    isActive
                      ? "bg-brand-orange text-black"
                      : "bg-transparent text-white hover:bg-white/[0.055]",
                  ].join(" ")}
                >
                  <img
                    src={coach.img}
                    alt=""
                    className="h-16 w-16 rounded-sm object-cover sm:h-20 sm:w-20"
                    loading="lazy"
                  />
                  <span>
                    <span
                      className={[
                        "block text-base font-black uppercase leading-tight",
                        isActive ? "text-black" : "text-white",
                      ].join(" ")}
                    >
                      {coach.name}
                    </span>
                    <span
                      className={[
                        "mt-1 block text-[10px] font-black uppercase tracking-[0.14em]",
                        isActive ? "text-black/65" : "text-brand-orange",
                      ].join(" ")}
                    >
                      {coach.role}
                    </span>
                    <span
                      className={[
                        "mt-3 block text-sm leading-relaxed",
                        isActive ? "text-black/72" : "text-white/52",
                      ].join(" ")}
                    >
                      {coach.focus}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
