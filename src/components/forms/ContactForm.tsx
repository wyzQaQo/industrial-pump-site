"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, getWhatsappUrl } from "@/lib/seo";

interface ContactFormProps {
  locale: Locale;
}

export function ContactForm({ locale }: ContactFormProps) {
  const dict = getDictionary(locale);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [model, setModel] = useState("");
  const [reqs, setReqs] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const summaryBody = [
    `Name: ${name}`,
    `Company: ${company}`,
    `Email: ${email}`,
    `Phone/WhatsApp: ${phone || "-"}`,
    `Country: ${country || "-"}`,
    `Model/OEM Code: ${model || "-"}`,
    `Requirements:\n${reqs}`,
  ].join("\n");

  const mailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `100Pumps Engineering RFQ — ${company || name}`
  )}&body=${encodeURIComponent(summaryBody)}`;

  const waHref = getWhatsappUrl(`100Pumps Technical RFQ:\n${summaryBody}`);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-bg-card border border-emerald-500/35 rounded-xl p-8 space-y-5">
        <div className="flex items-center gap-3 text-emerald-400">
          <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
          <h2 className="text-lg font-bold text-text-primary">{dict.contact.sentTitle}</h2>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed">{dict.contact.sentDesc}</p>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={mailHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-sm transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            {dict.contact.openMail}
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {dict.contact.openWa}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-bg-card border border-border-subtle rounded-xl p-6 sm:p-8 space-y-5"
    >
      <h2 className="text-lg font-bold text-text-primary">{dict.contact.formTitle}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="field-group">
          <label
            htmlFor="rfq-name"
            className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider"
          >
            {dict.contact.name}
          </label>
          <input
            id="rfq-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={dict.contact.namePh}
            className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange outline-none transition-colors"
          />
          <p className="field-error hidden text-xs text-red-400 mt-1">{dict.contact.nameErr}</p>
        </div>

        <div className="field-group">
          <label
            htmlFor="rfq-company"
            className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider"
          >
            {dict.contact.company}
          </label>
          <input
            id="rfq-company"
            type="text"
            required
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={dict.contact.companyPh}
            className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange outline-none transition-colors"
          />
          <p className="field-error hidden text-xs text-red-400 mt-1">{dict.contact.companyErr}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="field-group">
          <label
            htmlFor="rfq-email"
            className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider"
          >
            {dict.contact.email}
          </label>
          <input
            id="rfq-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={dict.contact.emailPh}
            className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange outline-none transition-colors"
          />
          <p className="field-error hidden text-xs text-red-400 mt-1">{dict.contact.emailErr}</p>
        </div>

        <div>
          <label
            htmlFor="rfq-phone"
            className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider"
          >
            {dict.contact.phone}
          </label>
          <input
            id="rfq-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={dict.contact.phonePh}
            className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="rfq-country"
            className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider"
          >
            {dict.contact.country}
          </label>
          <input
            id="rfq-country"
            type="text"
            autoComplete="country-name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder={dict.contact.countryPh}
            className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="rfq-model"
            className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider"
          >
            {dict.contact.model}
          </label>
          <input
            id="rfq-model"
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder={dict.contact.modelPh}
            className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange outline-none transition-colors"
          />
        </div>
      </div>

      <div className="field-group">
        <label
          htmlFor="rfq-reqs"
          className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider"
        >
          {dict.contact.reqs}
        </label>
        <textarea
          id="rfq-reqs"
          rows={5}
          required
          value={reqs}
          onChange={(e) => setReqs(e.target.value)}
          placeholder={dict.contact.reqsPh}
          className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange outline-none transition-colors"
        />
        <p className="field-error hidden text-xs text-red-400 mt-1">{dict.contact.reqsErr}</p>
      </div>

      <button
        type="submit"
        className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-4 rounded-lg font-bold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(232,92,26,0.25)] hover:shadow-[0_0_30px_rgba(232,92,26,0.35)] flex items-center justify-center gap-2 cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        {dict.contact.submit}
      </button>
    </form>
  );
}
