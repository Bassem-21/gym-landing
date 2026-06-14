import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBarsStaggered } from "@fortawesome/free-solid-svg-icons";

const NAV_ITEMS = [
  { label: "Programs", id: "why" },
  { label: "About", id: "about" },
  { label: "Coaches", id: "coaches" },
  { label: "Schedule", id: "schedule" },
  { label: "Pricing", id: "pricing" },
  { label: "Results", id: "stories" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
];

export default function Navbar({ activeSection, isScrolled, onOpenMenu }) {
  const whatsappLink =
    "https://wa.me/96170134290?text=Hello%2C%20I%20want%20to%20book%20a%20free%20trial%20session";

  const handleScroll = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const offset = id === "hero" ? 0 : 84;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const isActive = (id) => {
    if (id === "why") return activeSection === "why";
    if (id === "contact") return activeSection === "contact";
    return activeSection === id;
  };

  return (
    <nav className={`nav ${isScrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-inner">
        <div className="logo-elite" onClick={(e) => handleScroll(e, "hero")} style={{ cursor: "pointer" }}>
          <span className="logo-elite-elite">ELITE</span>
          <span className="logo-elite-fit">FIT</span>
        </div>
        <div className="hidden md:flex items-center gap-5 text-[10px] font-black uppercase tracking-[0.16em] text-white/58 lg:gap-7 lg:text-[11px]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleScroll(e, item.id)}
              className={[
                "nav-link",
                isActive(item.id) ? "nav-link-active" : "",
              ].join(" ")}
              aria-current={isActive(item.id) ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a href={whatsappLink} className="hidden md:inline-flex btn-primary">
          Book a Free Trial
        </a>

        <button
          className="md:hidden text-white p-2"
          aria-label="Menu"
          onClick={onOpenMenu}
        >
          <FontAwesomeIcon icon={faBarsStaggered} className="h-5 w-5" />
        </button>
      </div>
    </nav>
  );
}
