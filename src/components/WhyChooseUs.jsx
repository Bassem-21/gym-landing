import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBolt,
  faBullseye,
  faDumbbell,
  faHeartPulse,
} from "@fortawesome/free-solid-svg-icons";

const programs = [
  {
    title: "Strength",
    icon: faDumbbell,
    label: "Progressive lifting",
    desc: "Compound lifts, machine work, and weekly progression for muscle and strength.",
  },
  {
    title: "Conditioning",
    icon: faBolt,
    label: "High-output training",
    desc: "HIIT, circuits, boxing, and athletic intervals to build stamina and control.",
  },
  {
    title: "Coaching",
    icon: faBullseye,
    label: "Personal direction",
    desc: "Technique checks, goal-based plans, and nutrition guidance when you need structure.",
  },
  {
    title: "Recovery",
    icon: faHeartPulse,
    label: "Mobility and durability",
    desc: "Mobility blocks and smart training loads that help you keep showing up.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section section-charcoal" id="why">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="section-kicker">Training paths</span>
            <h2 className="section-title">Pick the work. We guide the rest.</h2>
          </div>
          <p className="section-copy lg:ml-auto">
            Every member gets a route into training, whether the goal is fat
            loss, strength, performance, or feeling capable again.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <article
              key={program.title}
              className="group bg-brand-dark p-6 transition hover:bg-[#11110d]"
            >
              <div className="flex items-center justify-between">
                <FontAwesomeIcon
                  icon={program.icon}
                  className="h-7 w-7 text-brand-orange"
                />
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-white/35 group-hover:text-brand-green">
                  {program.label}
                </span>
              </div>
              <h3 className="mt-10 text-2xl font-black uppercase leading-none text-white">
                {program.title}
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-white/58">
                {program.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
