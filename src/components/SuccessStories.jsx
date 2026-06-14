import { useMemo, useRef, useState } from "react";

export default function SuccessStories() {
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);

  const stories = useMemo(
    () => [
      {
        id: "jake",
        name: "Jake Morrison",
        age: 34,
        program: "WEIGHT LOSS PROGRAM",
        durationLabel: "6 Months",
        beforeImg:
          "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1400&auto=format&fit=crop",
        afterImg:
          "https://images.unsplash.com/photo-1599058918144-1ffabb6ab9a0?q=80&w=1400&auto=format&fit=crop",
        metrics: [
          { value: "45 lbs", label: "WEIGHT LOST", icon: "\u2198" },
          { value: "32% to 15%", label: "BODY FAT", icon: "\u2198" },
          { value: "6 Months", label: "DURATION", icon: "TIME" },
        ],
        quote:
          "\"I walked in feeling hopeless about my health. The coaches built me a plan I could actually stick to. 45 pounds later, I feel like a new person.\"",
      },
      {
        id: "sarah",
        name: "Sarah Kim",
        age: 28,
        program: "BODY TRANSFORMATION",
        durationLabel: "8 Months",
        beforeImg:
          "https://images.unsplash.com/photo-1546483875-ad9014c88eba?q=80&w=1400&auto=format&fit=crop",
        afterImg:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1400&auto=format&fit=crop",
        metrics: [
          { value: "35 lbs", label: "WEIGHT LOST", icon: "\u2198" },
          { value: "38% to 22%", label: "BODY FAT", icon: "\u2198" },
          { value: "8 Months", label: "DURATION", icon: "TIME" },
        ],
        quote:
          "\"I never thought I'd enjoy working out. The community here kept me motivated every single day. My confidence is through the roof now.\"",
      },
      {
        id: "marcus",
        name: "Marcus Chen",
        age: 23,
        program: "MUSCLE BUILDING",
        durationLabel: "10 Months",
        beforeImg:
          "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1400&auto=format&fit=crop",
        afterImg:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1400&auto=format&fit=crop",
        metrics: [
          { value: "30 lbs", label: "MUSCLE GAINED", icon: "\u2197" },
          { value: "95 to 245 lbs", label: "BENCH PRESS", icon: "\u2197" },
          { value: "10 Months", label: "DURATION", icon: "TIME" },
        ],
        quote:
          "\"I was the skinniest guy in every room. The strength program here completely changed my physique and my mindset. I finally feel strong.\"",
      },
      {
        id: "jad",
        name: "Jad Thought",
        age: 23,
        program: "POWER LIFTING",
        durationLabel: "10 Months",
        beforeImg:
          "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1400&auto=format&fit=crop",
        afterImg:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1400&auto=format&fit=crop",
        metrics: [
          { value: "30 lbs", label: "MUSCLE GAINED", icon: "\u2197" },
          { value: "95 to 245 lbs", label: "BENCH PRESS", icon: "\u2197" },
          { value: "10 Months", label: "DURATION", icon: "TIME" },
        ],
        quote:
          "\"I was the skinniest guy in every room. The strength program here completely changed my physique and my mindset. I finally feel strong.\"",
      },
    ],
    []
  );

  const visibleStories = showAll ? stories : stories.slice(0, 3);

  return (
    <section id="stories" ref={sectionRef} className="section section-dark">
      <div className="container-page">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <span className="section-kicker">Member results</span>
            <h2 className="section-title">Work you can see.</h2>
          </div>
          <p className="section-copy md:ml-auto">
            Real progress comes from repeated sessions, coaching adjustments,
            and a plan that survives busy weeks.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {visibleStories.map((s) => (
            <StoryCard key={s.id} story={s} />
          ))}
        </div>

        {stories.length > 3 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => {
                if (showAll) {
                  sectionRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });

                  window.setTimeout(() => {
                    setShowAll(false);
                  }, 350);
                } else {
                  setShowAll(true);
                }
              }}
              className="btn-secondary"
            >
              {showAll ? "View less" : "View more"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function StoryCard({ story }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md border border-white/10 bg-white/[0.04] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
      <BeforeAfter
        beforeImg={story.beforeImg}
        afterImg={story.afterImg}
        program={story.program}
        durationLabel={story.durationLabel}
      />

      <div className="flex flex-1 flex-col border-t border-white/10 bg-black/35 px-6 py-5">
        <div className="grid grid-cols-3 gap-4">
          {story.metrics.map((m) => (
            <div key={m.label} className="text-center">
              <div className="text-xs font-black text-brand-orange">
                {m.icon}
              </div>
              <div className="mt-1 text-xs font-black text-white sm:text-sm">
                {m.value}
              </div>
              <div className="mt-1 text-[10px] tracking-[0.18em] uppercase text-white/45">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 text-sm text-white/70 leading-relaxed italic min-h-[72px] line-clamp-3">
          {story.quote}
        </div>

        <div className="mt-auto flex items-baseline gap-2 pt-4">
          <div className="text-sm font-black text-white">{story.name}</div>
          <div className="text-white/40 text-xs">Age {story.age}</div>
        </div>
      </div>
    </article>
  );
}

function BeforeAfter({ beforeImg, afterImg, program, durationLabel }) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative h-[420px] bg-black">
      <img
        src={afterImg}
        alt="After"
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${pos}%` }}
        aria-hidden="true"
      >
        <img
          src={beforeImg}
          alt="Before"
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

      <div className="absolute top-4 left-4">
        <span className="rounded-sm border border-white/10 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white/80">
          BEFORE
        </span>
      </div>

      <div className="absolute top-4 right-4">
        <span className="rounded-sm bg-brand-orange px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-black">
          AFTER
        </span>
      </div>

      <div className="absolute bottom-3 left-4">
        <span className="rounded-sm border border-white/10 bg-black/55 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-brand-green">
          {program}
        </span>
      </div>

      <div className="absolute bottom-3 right-4 text-[10px] tracking-[0.14em] uppercase text-white/75 font-semibold">
        {durationLabel}
      </div>

      <div
        className="absolute top-0 bottom-0"
        style={{ left: `calc(${pos}% - 1px)` }}
        aria-hidden="true"
      >
        <div className="h-full w-[2px] bg-white/70" />
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
            <span className="text-lg font-black text-black">&lt;&gt;</span>
          </div>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Before and after slider"
        className="
          absolute inset-0 w-full h-full
          opacity-0 cursor-ew-resize
        "
      />
    </div>
  );
}
