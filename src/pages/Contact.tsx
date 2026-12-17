import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, Mail } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { PageHero } from "@/components/site/PageHero";
import { trackLead } from "@/lib/track";
import "@/components/site/premium.css";

const EMAIL = "hello@havenvertex.com";

const COUNTRIES = ["Australia", "United Kingdom", "United States", "Canada", "Netherlands", "Other"];
const PLATFORMS = ["WordPress", "Wix / Wix Studio", "Squarespace", "Shopify", "Duda", "Etsy", "Other", "Not sure", "No website yet"];
const NEEDS = ["Ongoing website care", "Local & on-page SEO", "New website or redesign", "Website & SEO audit", "White-label support for my agency"];
const GOALS = ["More enquiries or bookings", "Rank higher in local search", "A modern website that reflects our quality", "Reliable ongoing maintenance", "Support for our agency's clients"];
const LOW_BUDGET = "Below these ranges";
const BUDGETS = [
  "Monthly care: $500–$900 USD / month",
  "Monthly care: $950–$1,500 USD / month",
  "Monthly care: $1,500+ USD / month",
  "Website project: $1,200–$2,500 USD",
  "Website project: $2,500–$5,000 USD",
  "Website project: $5,000+ USD",
  "One-off audit: $350 USD",
  LOW_BUDGET,
];
const TIMELINES = ["As soon as possible", "Within 1 month", "1–3 months", "Just planning ahead"];

const pick = (label: string) => z.string().min(1, `Please choose ${label}`);
const schema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(100),
  business: z.string().trim().min(1, "Please add your business name").max(120),
  email: z.string().trim().email("Please add a valid email").max(255),
  country: pick("your country"),
  website: z.string().trim().min(1, "Please add your website, or write \"No website yet\"").max(200),
  platform: pick("your current platform"),
  need: pick("what you need"),
  goal: pick("your primary goal"),
  budget: pick("a budget"),
  timeline: pick("a timeline"),
  notes: z.string().trim().max(1500).optional(),
});
type Form = z.infer<typeof schema>;
const EMPTY: Form = { name: "", business: "", email: "", country: "", website: "", platform: "", need: "", goal: "", budget: "", timeline: "", notes: "" };

const Select = ({ id, label, value, options, onChange }: { id: keyof Form; label: string; value: string; options: string[]; onChange: (v: string) => void }) => (
  <div className="pv-field">
    <label htmlFor={id}>{label}</label>
    <select id={id} name={id} required value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="" disabled>Select…</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

const ContactPage = () => {
  const [form, setForm] = useState<Form>(EMPTY);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const set = (k: keyof Form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));
  const text = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(k)(e.target.value);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      toast({ title: "Please check the form", description: r.error.issues[0].message, variant: "destructive" });
      return;
    }
    const d = r.data;
    // Web3Forms access key: public by design (it can only deliver to hello@havenvertex.com).
    const key = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) || "f05e4f0f-cbb4-45ca-9f3b-193145b7fe3c";
    const subject = `[HAVEN VERTEX] ${d.need} enquiry from ${d.name} (${d.business})`;
    setLoading(true);
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: key, subject, from_name: "Haven Vertex website", botcheck: "", ...d, notes: d.notes || "-" }),
    })
      .then((res) => res.json())
      .then((json) => {
        if (!(json.success === true || json.success === "true")) throw new Error(json.message);
        trackLead("contact");
        setSent(true);
        setForm(EMPTY);
        window.scrollTo({ top: 0, behavior: "smooth" });
      })
      .catch(() => toast({ title: "Couldn't send your details", description: `Please email ${EMAIL} directly.`, variant: "destructive" }))
      .finally(() => setLoading(false));
  };

  return (
    <div className="pv">
      <PageHero
        eyebrow="Book a call"
        title="Let's talk about your website."
        accent="your website."
        intro="A short, no-pressure fit call. Tell me where your website is now and where you want it to be. I'll tell you honestly whether I can help and what it would take."
      />

      <section className="pv-sec" style={{ paddingTop: "3rem" }}>
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <p className="pv-eyebrow">What to expect</p>
            <h2 className="pv-h2 font-serif" style={{ fontSize: "clamp(28px,3vw,38px)" }}>How the fit call works</h2>
            <ul className="pv-points">
              <li><b>10 minutes, on video or phone,</b> at a time that suits your time zone</li>
              <li><b>We cover</b> your website, your goals and what's getting in the way</li>
              <li><b>You leave with</b> a clear next step, whether or not we work together</li>
              <li><b>No hard sell.</b> If I'm not the right fit, I'll say so.</li>
            </ul>
            <div className="mt-8 grid gap-2 text-[15px] text-muted-foreground">
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 font-semibold text-lavender-deep"><Mail className="h-4 w-4" />{EMAIL}</a>
              <p className="m-0">I work across Australian, UK, US, Canadian and European time zones. Messages are answered within one business day.</p>
            </div>
          </div>

          {sent ? (
            <div className="pv-form" role="status">
              <div className="pv-done">
                <CheckCircle2 className="h-12 w-12 text-lavender-deep" />
                <h2 className="font-serif">Thank you. Your details are with me.</h2>
                <p>I'll review your website and reply within one business day. If it looks like a good fit, my reply will include a link to book your 10-minute call.</p>
                <button type="button" className="pv-btn pv-btn-ghost mt-2" onClick={() => setSent(false)}>Send another enquiry</button>
              </div>
            </div>
          ) : (
            <form className="pv-form" onSubmit={submit} noValidate>
              <div>
                <h2 className="font-serif">Tell me about your project</h2>
                <p className="mt-2 text-[15px] text-muted-foreground">To make the most of our time, please fill in this short form first. I review every enquiry personally and reply within one business day.</p>
              </div>
              <div className="pv-grid2">
                <div className="pv-field"><label htmlFor="name">Your name</label><input id="name" name="name" type="text" autoComplete="name" required maxLength={100} value={form.name} onChange={text("name")} /></div>
                <div className="pv-field"><label htmlFor="business">Business name</label><input id="business" name="business" type="text" autoComplete="organization" required maxLength={120} value={form.business} onChange={text("business")} /></div>
              </div>
              <div className="pv-grid2">
                <div className="pv-field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={255} placeholder="you@business.com" value={form.email} onChange={text("email")} /></div>
                <Select id="country" label="Country" value={form.country} options={COUNTRIES} onChange={set("country")} />
              </div>
              <div className="pv-grid2">
                <div className="pv-field">
                  <label htmlFor="website">Website URL</label>
                  <input id="website" name="website" type="text" inputMode="url" autoComplete="url" required maxLength={200} placeholder="yourwebsite.com" value={form.website} onChange={text("website")} />
                  <span className="hint">No site yet? Just type "No website yet".</span>
                </div>
                <Select id="platform" label="Current platform" value={form.platform} options={PLATFORMS} onChange={set("platform")} />
              </div>
              <div className="pv-grid2">
                <Select id="need" label="What do you need?" value={form.need} options={NEEDS} onChange={set("need")} />
                <Select id="goal" label="Primary goal" value={form.goal} options={GOALS} onChange={set("goal")} />
              </div>
              <div className="pv-grid2">
                <Select id="budget" label="Budget" value={form.budget} options={BUDGETS} onChange={set("budget")} />
                <Select id="timeline" label="Timeline" value={form.timeline} options={TIMELINES} onChange={set("timeline")} />
              </div>
              {form.budget === LOW_BUDGET && (
                <p className="pv-note" role="note">
                  Thanks for being upfront. My packages start at $500 USD a month for ongoing care and $1,200 USD for a website project, so I may not be the right fit right now. A one-off Website &amp; SEO Audit ($350 USD) is a good place to start, as it gives you a clear action plan you can work through at your own pace.
                </p>
              )}
              <div className="pv-field">
                <label htmlFor="notes">Anything else I should know? <i>(optional)</i></label>
                <textarea id="notes" name="notes" rows={4} maxLength={1500} placeholder="Current issues, deadlines, links to examples you like" value={form.notes} onChange={text("notes")} />
              </div>
              <button type="submit" className="pv-btn w-full" disabled={loading}>{loading ? "Sending…" : "Send my details"}</button>
              <p className="pv-fine">Your details are only used to reply to your enquiry. Never shared.</p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
