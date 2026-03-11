import { useState } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle, Loader2, Webhook, ChevronDown, ChevronUp } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const contactDetails = [
  {
    icon: MapPin,
    label: "Address",
    value: "VeerKunj, Near Shanta Ba Park, Nana Bazaar, Vallabh Vidhyanagar. Anand. Gujarat. 388120",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 97376 63396",
  },
  {
    icon: Mail,
    label: "Email",
    value: "devannshbhatt@yugarealtors.com",
  },
];

interface FormData {
  name: string;
  whatsapp: string;
  interest: string;
  visitDate: string;
  visitTime: string;
}

const INTERESTS = [
  "Luxury Villa",
  "Apartment / Flat",
  "Commercial Space",
  "Plot / Land",
  "Investment Property",
  "General Enquiry",
];

export default function YugaContact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    whatsapp: "",
    interest: "",
    visitDate: "",
    visitTime: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [autoResponderSent, setAutoResponderSent] = useState(false);
  const [crmSynced, setCrmSynced] = useState(false);
  const [crmWebhook, setCrmWebhook] = useState("");
  const [showCrmConfig, setShowCrmConfig] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      newErrors.name = "Please enter your full name.";
    if (!form.whatsapp || !/^[+\d\s\-()]{7,15}$/.test(form.whatsapp))
      newErrors.whatsapp = "Please enter a valid WhatsApp number.";
    if (!form.interest)
      newErrors.interest = "Please select a property interest.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const simulateAutoResponder = async () => {
    // Simulated auto-responder delay
    await new Promise((r) => setTimeout(r, 800));
    setAutoResponderSent(true);
    console.log(`[Auto-Responder] Callback request received for ${form.name}`);
  };

  const syncToCRM = async (data: FormData) => {
    if (!crmWebhook) {
      setCrmSynced(false);
      return;
    }
    try {
      await fetch(crmWebhook, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact: {
            name: data.name,
            whatsapp: data.whatsapp,
            interest: data.interest,
            visitDate: data.visitDate,
            visitTime: data.visitTime,
          },
          source: "Yuga Realtors Website",
          timestamp: new Date().toISOString(),
        }),
      });
      setCrmSynced(true);
      console.log("[CRM Sync] Lead pushed to CRM via webhook.");
    } catch {
      setCrmSynced(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    // Build WhatsApp message with form details
    const lines = [
      `Hi Yuga Realtors! I'd like to request a callback.`,
      ``,
      `*Name:* ${form.name}`,
      `*WhatsApp:* ${form.whatsapp}`,
      `*Interest:* ${form.interest}`,
    ];
    if (form.visitDate) lines.push(`*Preferred Visit Date:* ${form.visitDate}`);
    if (form.visitTime) lines.push(`*Preferred Visit Time:* ${form.visitTime}`);

    const whatsappUrl = `https://wa.me/919737663396?text=${encodeURIComponent(lines.join("\n"))}`;

    // Run CRM sync if configured
    await syncToCRM(form);

    setSubmitting(false);
    setSubmitted(true);

    // Open WhatsApp in new tab
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleReset = () => {
    setSubmitted(false);
    setAutoResponderSent(false);
    setCrmSynced(false);
    setForm({ name: "", whatsapp: "", interest: "", visitDate: "", visitTime: "" });
    setErrors({});
  };

  return (
    <section
      id="contact"
      style={{ background: "hsl(var(--charcoal))" }}
      className="py-28"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-16 text-center">
            <p className="section-label mb-4">Let's Connect</p>
            <h2
              className="display-heading text-4xl lg:text-5xl mb-4"
              style={{ color: "hsl(0 0% 100%)" }}
            >
              Request a Callback from our Experts.
            </h2>
            <div className="orange-divider mx-auto mb-6" />
            <p
              className="max-w-md mx-auto text-sm leading-relaxed"
              style={{ color: "hsl(0 0% 65%)" }}
            >
              Share your details and our team will get back to you within 24 hours.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* ── Form Panel ── */}
          <div
            className="lg:col-span-2 p-10"
            style={{ background: "hsl(var(--charcoal-light))" }}
          >
            {submitted ? (
              /* Success State */
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CheckCircle
                  size={52}
                  className="mb-5"
                  style={{ color: "hsl(var(--orange))" }}
                />
                <h3
                  className="font-display text-2xl font-semibold mb-3"
                  style={{ color: "hsl(0 0% 100%)" }}
                >
                  Message Received!
                </h3>
                <p style={{ color: "hsl(0 0% 65%)" }} className="text-sm mb-8 max-w-sm">
                  Our team will call you back shortly. Thank you for
                  your interest in Yuga Realtors.
                </p>

                {/* Auto-responder & CRM status */}
                <div className="w-full max-w-sm space-y-3 mb-8">
                  <div
                    className="flex items-center gap-3 p-3 text-left"
                    style={{ background: "hsl(0 0% 14%)" }}
                  >
                    <Mail size={16} style={{ color: "hsl(var(--orange))" }} />
                    <div className="flex-1">
                      <p
                        className="text-xs font-semibold"
                        style={{ color: "hsl(0 0% 85%)" }}
                      >
                        Callback Confirmation
                      </p>
                      <p
                        className="text-[11px]"
                        style={{ color: "hsl(0 0% 55%)" }}
                      >
                        Request received for {form.name}
                      </p>
                    </div>
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5"
                      style={{
                        background: "hsl(142 70% 45% / 0.15)",
                        color: "hsl(142 70% 45%)",
                      }}
                    >
                      SENT
                    </span>
                  </div>

                  {crmWebhook && (
                    <div
                      className="flex items-center gap-3 p-3 text-left"
                      style={{ background: "hsl(0 0% 14%)" }}
                    >
                      <Webhook size={16} style={{ color: "hsl(var(--orange))" }} />
                      <div className="flex-1">
                        <p
                          className="text-xs font-semibold"
                          style={{ color: "hsl(0 0% 85%)" }}
                        >
                          CRM Lead Sync
                        </p>
                        <p
                          className="text-[11px]"
                          style={{ color: "hsl(0 0% 55%)" }}
                        >
                          Lead pushed to your CRM
                        </p>
                      </div>
                      <span
                        className="text-[10px] font-semibold px-2 py-0.5"
                        style={{
                          background: crmSynced
                            ? "hsl(142 70% 45% / 0.15)"
                            : "hsl(45 95% 55% / 0.15)",
                          color: crmSynced
                            ? "hsl(142 70% 45%)"
                            : "hsl(45 95% 55%)",
                        }}
                      >
                        {crmSynced ? "SYNCED" : "PENDING"}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleReset}
                  className="text-xs font-semibold tracking-widest uppercase"
                  style={{ color: "hsl(var(--orange))" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10" noValidate>
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* Full Name */}
                  <div className="relative pt-5">
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      maxLength={100}
                      placeholder=" "
                      className="floating-input peer"
                      style={{
                        borderColor: errors.name
                          ? "hsl(0 72% 51%)"
                          : "hsl(0 0% 25%)",
                        color: "hsl(0 0% 95%)",
                      }}
                    />
                    <label className="floating-label">Full Name *</label>
                    {errors.name && (
                      <p className="mt-1.5 text-[11px]" style={{ color: "hsl(0 72% 51%)" }}>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* WhatsApp Number */}
                  <div className="relative pt-5">
                    <input
                      name="whatsapp"
                      type="tel"
                      value={form.whatsapp}
                      onChange={handleChange}
                      required
                      maxLength={15}
                      placeholder=" "
                      className="floating-input peer"
                      style={{
                        borderColor: errors.whatsapp
                          ? "hsl(0 72% 51%)"
                          : "hsl(0 0% 25%)",
                        color: "hsl(0 0% 95%)",
                      }}
                    />
                    <label className="floating-label">WhatsApp Number *</label>
                    {errors.whatsapp && (
                      <p className="mt-1.5 text-[11px]" style={{ color: "hsl(0 72% 51%)" }}>
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* Property Interest — dropdown */}
                  <div className="relative pt-5">
                    <select
                      name="interest"
                      value={form.interest}
                      onChange={handleChange}
                      className="floating-input appearance-none cursor-pointer peer"
                      style={{
                        borderColor: errors.interest
                          ? "hsl(0 72% 51%)"
                          : "hsl(0 0% 25%)",
                        color: form.interest
                          ? "hsl(0 0% 95%)"
                          : "hsl(0 0% 45%)",
                        background: "transparent",
                      }}
                    >
                      <option value="" style={{ background: "hsl(var(--charcoal-light))" }}>
                        Select property type…
                      </option>
                      {INTERESTS.map((interest) => (
                        <option
                          key={interest}
                          value={interest}
                          style={{ background: "hsl(var(--charcoal-light))" }}
                        >
                          {interest}
                        </option>
                      ))}
                    </select>
                    <label className="floating-label">Property Interest *</label>
                    {errors.interest && (
                      <p className="mt-1.5 text-[11px]" style={{ color: "hsl(0 72% 51%)" }}>
                        {errors.interest}
                      </p>
                    )}
                  </div>

                  {/* Preferred Visit Date */}
                  <div className="relative pt-5">
                    <input
                      name="visitDate"
                      type="date"
                      value={form.visitDate}
                      onChange={handleChange}
                      placeholder=" "
                      className="floating-input peer"
                      style={{
                        borderColor: "hsl(0 0% 25%)",
                        color: form.visitDate ? "hsl(0 0% 95%)" : "hsl(0 0% 45%)",
                      }}
                    />
                    <label className="floating-label">Preferred Visit Date</label>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* Preferred Visit Time */}
                  <div className="relative pt-5">
                    <input
                      name="visitTime"
                      type="time"
                      value={form.visitTime}
                      onChange={handleChange}
                      placeholder=" "
                      className="floating-input peer"
                      style={{
                        borderColor: "hsl(0 0% 25%)",
                        color: form.visitTime ? "hsl(0 0% 95%)" : "hsl(0 0% 45%)",
                      }}
                    />
                    <label className="floating-label">Preferred Visit Time</label>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Request Callback
                      </>
                    )}
                  </button>
                  <p className="text-[11px] leading-relaxed self-center" style={{ color: "hsl(0 0% 45%)" }}>
                    Our experts will call you back within 24 hours.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* ── Sidebar ── */}
          <div className="space-y-8">
            {contactDetails.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-5 items-start">
                <div
                  className="w-12 h-12 flex items-center justify-center shrink-0"
                  style={{ background: "hsl(var(--orange) / 0.15)" }}
                >
                  <Icon size={20} style={{ color: "hsl(var(--orange))" }} />
                </div>
                <div>
                  <p
                    className="text-xs font-semibold tracking-widest uppercase mb-1"
                    style={{ color: "hsl(0 0% 50%)" }}
                  >
                    {label}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "hsl(0 0% 90%)" }}
                  >
                    {value}
                  </p>
                </div>
              </div>
            ))}

            {/* Office Hours */}
            <div
              className="border-t pt-8"
              style={{ borderColor: "hsl(0 0% 25%)" }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ color: "hsl(0 0% 50%)" }}
              >
                Office Hours
              </p>
              {[
                { day: "Mon – Fri", time: "9:00 AM – 7:00 PM" },
                { day: "Saturday", time: "10:00 AM – 5:00 PM" },
                { day: "Sunday", time: "By Appointment" },
              ].map(({ day, time }) => (
                <div
                  key={day}
                  className="flex justify-between text-sm py-2 border-b"
                  style={{ borderColor: "hsl(0 0% 22%)" }}
                >
                  <span style={{ color: "hsl(0 0% 65%)" }}>{day}</span>
                  <span style={{ color: "hsl(0 0% 90%)" }}>{time}</span>
                </div>
              ))}
            </div>

            {/* ── CRM Webhook Config ── */}
            <div
              className="border-t pt-8"
              style={{ borderColor: "hsl(0 0% 25%)" }}
            >
              <button
                className="w-full flex items-center justify-between text-left"
                onClick={() => setShowCrmConfig(!showCrmConfig)}
              >
                <div className="flex items-center gap-2">
                  <Webhook size={14} style={{ color: "hsl(var(--orange))" }} />
                  <p
                    className="text-xs font-semibold tracking-widest uppercase"
                    style={{ color: "hsl(0 0% 50%)" }}
                  >
                    CRM Integration
                  </p>
                </div>
                {showCrmConfig ? (
                  <ChevronUp size={14} style={{ color: "hsl(0 0% 50%)" }} />
                ) : (
                  <ChevronDown size={14} style={{ color: "hsl(0 0% 50%)" }} />
                )}
              </button>

              {showCrmConfig && (
                <div className="mt-4 space-y-3">
                  <p className="text-[11px] leading-relaxed" style={{ color: "hsl(0 0% 50%)" }}>
                    Paste your CRM webhook URL (Zapier, HubSpot, Salesforce, etc.) to automatically sync new leads.
                  </p>
                  <input
                    type="url"
                    value={crmWebhook}
                    onChange={(e) => setCrmWebhook(e.target.value)}
                    placeholder="https://hooks.zapier.com/…"
                    className="w-full border-b-2 bg-transparent py-2 text-xs outline-none transition-colors placeholder:text-opacity-40"
                    style={{
                      borderColor: crmWebhook
                        ? "hsl(var(--orange))"
                        : "hsl(0 0% 30%)",
                      color: "hsl(0 0% 80%)",
                    }}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor = "hsl(var(--orange))")
                    }
                    onBlur={(e) =>
                      (e.currentTarget.style.borderColor = crmWebhook
                        ? "hsl(var(--orange))"
                        : "hsl(0 0% 30%)")
                    }
                  />
                  {crmWebhook && (
                    <div
                      className="flex items-center gap-2 px-3 py-2"
                      style={{ background: "hsl(var(--orange) / 0.1)" }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: "hsl(142 70% 45%)" }}
                      />
                      <span className="text-[10px] font-semibold" style={{ color: "hsl(0 0% 70%)" }}>
                        Webhook configured — leads will auto-sync on submit
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Google Maps Embed Placeholder */}
        <div className="mt-20">
          <div className="text-center mb-8">
            <p className="section-label mb-2" style={{ color: "hsl(var(--orange))" }}>
              Find Us
            </p>
            <h3
              className="display-heading text-2xl"
              style={{ color: "hsl(0 0% 90%)" }}
            >
              Our Office Location
            </h3>
          </div>
          <div
            className="w-full h-[400px] relative overflow-hidden"
            style={{
              background: "hsl(0 0% 10%)",
              border: "1px solid hsl(0 0% 18%)",
            }}
          >
            <iframe
              title="Yuga Realtors Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.5!2d72.9273!3d22.5527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e4e743e5a0b0d%3A0x7f6e1db26aa0a3f0!2sVallabh%20Vidyanagar%2C%20Anand%2C%20Gujarat%20388120!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(0.8) contrast(1.1) brightness(0.8)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Overlay pin label */}
            <div
              className="absolute bottom-6 left-6 px-5 py-3 flex items-center gap-3 shadow-lg"
              style={{ background: "hsl(var(--charcoal))", border: "1px solid hsl(0 0% 18%)" }}
            >
              <div
                className="w-3 h-3 rounded-full animate-pulse"
                style={{ background: "hsl(var(--orange))" }}
              />
              <div>
                <p className="text-xs font-semibold" style={{ color: "hsl(0 0% 90%)" }}>
                  Yuga Realtors HQ
                </p>
                <p className="text-[10px]" style={{ color: "hsl(0 0% 55%)" }}>
                  VeerKunj, Vallabh Vidhyanagar, Anand
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
