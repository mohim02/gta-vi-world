"use client";

import { useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("gta-vi-world-cookie-consent");

    if (!consent) {
      setVisible(true);
    }
  }, []);

  const saveConsent = (choice: "accepted" | "declined") => {
    localStorage.setItem("gta-vi-world-cookie-consent", choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-consent">
      <div className="cookie-consent-icon">
        <Cookie size={22} />
      </div>

      <div className="cookie-consent-content">
        <h3>We value your privacy</h3>
        <p>
          This website uses local storage to remember your preferences.
          You can accept or decline optional storage.
        </p>
      </div>

      <div className="cookie-consent-actions">
        <button
          type="button"
          className="cookie-decline"
          onClick={() => saveConsent("declined")}
        >
          Decline
        </button>

        <button
          type="button"
          className="cookie-accept"
          onClick={() => saveConsent("accepted")}
        >
          Accept
        </button>
      </div>

      <button
        type="button"
        className="cookie-close"
        onClick={() => setVisible(false)}
        aria-label="Close cookie notice"
      >
        <X size={17} />
      </button>
    </div>
  );
}