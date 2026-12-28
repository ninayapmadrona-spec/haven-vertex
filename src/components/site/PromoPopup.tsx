import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

// Small corner pop-up (no overlay, never blocks the page).
// Auto-hides after the offer ends and stays closed for a week once dismissed.
const OFFER_ENDS = new Date("2027-03-01T00:00:00+11:00");
const KEY = "hv-promo-dismissed";
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;

const wasDismissed = () => {
  try {
    const t = Number(localStorage.getItem(KEY) || 0);
    return t && Date.now() - t < SNOOZE_MS;
  } catch {
    return false;
  }
};

export const PromoPopup = () => {
  const [show, setShow] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (new Date() >= OFFER_ENDS || wasDismissed()) return;
    const t = window.setTimeout(() => setShow(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  const close = () => {
    setShow(false);
    try { localStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ }
  };

  if (!show || pathname.startsWith("/contact")) return null;

  return (
    <aside className="hv-promo" role="complementary" aria-label="January and February offer">
      <button type="button" className="hv-promo-x" onClick={close} aria-label="Close offer">×</button>
      <p className="hv-promo-eyebrow">January &amp; February offer</p>
      <p className="hv-promo-title">Your discovery call is free.</p>
      <p className="hv-promo-text">Start a care plan and get <b>10% off your first month</b>.</p>
      <Link to="/contact" onClick={close} className="hv-promo-btn">Book a free 10-minute call</Link>
    </aside>
  );
};
