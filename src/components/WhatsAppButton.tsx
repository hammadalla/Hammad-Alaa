import { contact } from '../content';

/** Fixed chat button. Hidden while the mobile menu is open (html.nav-open). */
export function WhatsAppButton() {
  return (
    <a
      className="wa"
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with Hammad, ${contact.phone} (opens in a new tab)`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M12.04 2a9.9 9.9 0 0 0-8.4 15.14L2 22l4.98-1.6A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.14 15.06l-.3-.18-2.95.95.96-2.87-.19-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 3.6c-.18 0-.47.07-.71.34-.24.27-.93.9-.93 2.2 0 1.3.95 2.55 1.08 2.73.13.18 1.83 2.9 4.5 3.95 2.22.87 2.67.7 3.15.65.48-.04 1.55-.63 1.77-1.24.22-.61.22-1.13.15-1.24-.06-.11-.24-.18-.5-.31-.27-.14-1.55-.77-1.79-.86-.24-.09-.41-.13-.59.13-.17.27-.68.87-.83 1.05-.16.18-.31.2-.58.07-.26-.13-1.1-.41-2.1-1.3-.78-.69-1.3-1.55-1.45-1.81-.16-.27-.02-.41.11-.54.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.59-1.41-.81-1.93-.21-.5-.43-.44-.59-.45h-.5Z"
        />
      </svg>
    </a>
  );
}
