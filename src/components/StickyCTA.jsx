import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export default function StickyCTA() {
  const whatsappLink =
    "https://wa.me/96170134290?text=Hello%2C%20I%20want%20to%20book%20a%20free%20trial%20session";

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-black/90 px-4 py-3 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a href="#pricing" className="btn-secondary min-h-11 px-3 py-2 text-sm">
          <FontAwesomeIcon icon={faCalendarCheck} className="mr-2" />
          Plans
        </a>
        <a href={whatsappLink} className="btn-primary min-h-11 px-3 py-2 text-sm">
          <FontAwesomeIcon icon={faWhatsapp} className="mr-2" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
