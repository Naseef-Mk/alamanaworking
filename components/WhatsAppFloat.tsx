import { site } from "../lib/site";

export default function WhatsAppFloat() {
  return (
    <a
      aria-label="Chat with Al Amana Technologies on WhatsApp"
      className="whatsapp-float"
      href={`https://wa.me/${site.whatsapp}`}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span aria-hidden="true">↗</span>
      <span className="whatsapp-float-label">WhatsApp</span>
    </a>
  );
}
