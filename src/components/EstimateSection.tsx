import React, { useState } from "react";
import { Phone, Mail, CheckCircle2, ExternalLink } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "../data/premierLawnData";

const EstimateSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    propertyType: "Residential",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildEmailPayload = () => {
    const subject = `Free Estimate Request: ${
      formData.service || "Outdoor Project"
    } — ${formData.fullName || "Client"}`;

    const bodyLines = [
      `Full Name: ${formData.fullName}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Service Required: ${formData.service || "Not specified"}`,
      `Property Type: ${formData.propertyType}`,
      "",
      "Project Details:",
      formData.details || "None",
    ];

    return { subject, body: bodyLines.join("\n") };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = recipientEmail.trim() || formData.email;
    const { subject, body } = buildEmailPayload();
    const mailtoUrl = `mailto:${encodeURIComponent(
      target
    )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setLastMailtoUrl(mailtoUrl);
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const openGmailCompose = () => {
    const target = recipientEmail.trim() || formData.email;
    const { subject, body } = buildEmailPayload();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      target
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-24 bg-[#173D2B] text-[#F7F7F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#6D984B] font-bold">
              Free Estimate
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-white">
              Let&apos;s Make Your Property Stand Out.
            </h2>
            <p className="text-sm sm:text-base text-[#F7F7F0]/80 leading-relaxed">
              Tell us about your outdoor project, and let&apos;s discuss how we
              can help.
            </p>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F7F0] text-[#242B27] hover:bg-white transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#173D2B] text-[#6D984B] flex items-center justify-center">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#173D2B]/70 font-bold">
                  Tap to Call
                </p>
                <p className="text-sm font-bold text-[#173D2B]">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white text-[#242B27] p-6 sm:p-10 shadow-card">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#6D984B]/20 text-[#173D2B] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-[#173D2B]">
                    Estimate Draft Prepared
                  </h3>
                  <p className="text-sm text-[#242B27]/80 max-w-md mx-auto">
                    No backend required — your quote summary is ready to open in
                    your mail app or Gmail.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    {lastMailtoUrl && (
                      <a
                        href={lastMailtoUrl}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#173D2B] text-white text-sm font-semibold hover:bg-[#6D984B]"
                      >
                        <Mail size={16} />
                        Open Mail App
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={openGmailCompose}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F7F7F0] border premier-line text-[#173D2B] text-sm font-semibold hover:border-[#173D2B]"
                    >
                      <ExternalLink size={16} />
                      Open in Gmail
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-5 py-2 rounded-full border premier-line text-xs uppercase tracking-wider font-bold text-[#173D2B]"
                  >
                    Edit / Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D2B] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F7F0] border premier-line text-sm focus:outline-none focus:border-[#173D2B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D2B] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="270-792-2591"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F7F0] border premier-line text-sm focus:outline-none focus:border-[#173D2B]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D2B] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F7F0] border premier-line text-sm focus:outline-none focus:border-[#173D2B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D2B] mb-1.5">
                        Service Required *
                      </label>
                      <select
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F7F0] border premier-line text-sm focus:outline-none focus:border-[#173D2B]"
                      >
                        <option value="">Select service</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D2B] mb-1.5">
                        Property Type *
                      </label>
                      <select
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F7F0] border premier-line text-sm focus:outline-none focus:border-[#173D2B]"
                      >
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#173D2B] mb-1.5">
                      Recipient Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      placeholder="Add verified business email before publishing"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F7F0] border premier-line text-sm focus:outline-none focus:border-[#173D2B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#173D2B] mb-1.5">
                      Project Details
                    </label>
                    <textarea
                      name="details"
                      rows={4}
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="Share lawn size, hardscaping goals, sod/seeding needs, or timeline..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F7F0] border premier-line text-sm focus:outline-none focus:border-[#173D2B] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#6D984B] text-white text-sm font-bold hover:bg-[#173D2B] transition-colors shadow-soft"
                  >
                    Request My Free Estimate
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EstimateSection;