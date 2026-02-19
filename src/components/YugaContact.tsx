import { useState } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle } from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    label: "Address",
    value: "12th Floor, One BKC, Bandra Kurla Complex, Mumbai – 400051",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98200 56789",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@yugarealtors.in",
  },
];

export default function YugaContact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" style={{ background: "hsl(var(--charcoal))" }} className="py-28">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="section-label mb-4">Let's Connect</p>
          <h2
            className="display-heading text-4xl lg:text-5xl mb-4"
            style={{ color: "hsl(0 0% 100%)" }}
          >
            Get in Touch
          </h2>
          <div className="orange-divider mx-auto mb-6" />
          <p
            className="max-w-md mx-auto text-sm leading-relaxed"
            style={{ color: "hsl(0 0% 65%)" }}
          >
            Ready to find your sanctuary? Our advisors are here to guide you
            every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Form */}
          <div
            className="lg:col-span-2 p-10"
            style={{ background: "hsl(var(--charcoal-light))" }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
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
                <p style={{ color: "hsl(0 0% 65%)" }} className="text-sm">
                  Our team will reach out to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-xs font-semibold tracking-widest uppercase"
                  style={{ color: "hsl(var(--orange))" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <div>
                    <label
                      className="block text-xs font-semibold tracking-widest uppercase mb-3"
                      style={{ color: "hsl(0 0% 60%)" }}
                    >
                      Full Name *
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Arjun Sharma"
                      className="form-input"
                      style={{
                        borderColor: "hsl(0 0% 35%)",
                        color: "hsl(0 0% 95%)",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs font-semibold tracking-widest uppercase mb-3"
                      style={{ color: "hsl(0 0% 60%)" }}
                    >
                      Email Address *
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="arjun@email.com"
                      className="form-input"
                      style={{
                        borderColor: "hsl(0 0% 35%)",
                        color: "hsl(0 0% 95%)",
                      }}
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold tracking-widest uppercase mb-3"
                    style={{ color: "hsl(0 0% 60%)" }}
                  >
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="form-input"
                    style={{
                      borderColor: "hsl(0 0% 35%)",
                      color: "hsl(0 0% 95%)",
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold tracking-widest uppercase mb-3"
                    style={{ color: "hsl(0 0% 60%)" }}
                  >
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell us about your dream property..."
                    className="form-input resize-none"
                    style={{
                      borderColor: "hsl(0 0% 35%)",
                      color: "hsl(0 0% 95%)",
                    }}
                  />
                </div>
                <button type="submit" className="btn-primary gap-3">
                  <Send size={15} />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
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

            {/* Office hours */}
            <div
              className="mt-8 border-t pt-8"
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
          </div>
        </div>
      </div>
    </section>
  );
}
