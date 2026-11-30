// Sends a GA4 "generate_lead" event when a form is sent successfully.
// No personal details are included, only which form it was.
export const trackLead = (form: string) => {
  try {
    const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    if (typeof g === "function") g("event", "generate_lead", { form_name: form });
  } catch { /* analytics must never break the form */ }
};
