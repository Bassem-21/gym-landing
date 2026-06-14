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

export default function MobileMenu({ activeSection, open, onClose }) {
  const whatsappLink =
    "https://wa.me/96170134290?text=Hello%2C%20I%20want%20to%20book%20a%20free%20trial%20session";

  if (!open) return null;

  const handleScroll = (e, id) => {
    e.preventDefault();
    onClose();

    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;

      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: "smooth" });
    }, 0);
  };

  return (
    <>
      <div className="mobile-menu-overlay" onClick={onClose} />
      <div className="mobile-menu">
        <button
          className="mobile-menu-close"
          onClick={onClose}
          aria-label="Close menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="logo-elite mb-8">
          <span className="logo-elite-elite">ELITE</span>
          <span className="logo-elite-fit">FIT</span>
        </div>

        <nav className="mobile-nav-links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleScroll(e, item.id)}
              className={activeSection === item.id ? "text-brand-orange" : ""}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mobile-menu-cta">
          <a href={whatsappLink} className="btn-primary w-full mb-4">
            Book a Free Trial
          </a>
          <a href="#about" onClick={(e) => handleScroll(e, "about")} className="btn-outline w-full">
            <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
            See the Gym
          </a>
        </div>
      </div>
    </>
  );
}
