"use client";

import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Send, X } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, getWhatsappUrl } from "@/lib/seo";

interface FloatingRFQProps {
  locale: Locale;
}

/**
 * Native Popover API (`popover="auto"`) quick-inquiry launcher with zero extra modal library overhead,
 * direct sales@100pumps.com email link, WhatsApp +1 (786) 408-2951 link, and deferred :user-invalid validation.
 */
export function FloatingRFQ({ locale }: FloatingRFQProps) {
  const dict = getDictionary(locale);
  const [email, setEmail] = useState("");
  const [model, setModel] = useState("");
  const [note, setNote] = useState("");
  const [prepared, setPrepared] = useState(false);

  const composedText = prepared
    ? `${dict.brand.whatsappPrefill}\nEmail: ${email}\nModel/Part: ${model || "-"}\nSpecs: ${note}`
    : dict.brand.whatsappPrefill;

  const waHref = getWhatsappUrl(composedText);
  const mailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `100Pumps Quick RFQ${model ? ` — ${model}` : ""}`
  )}&body=${encodeURIComponent(composedText)}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPrepared(true);
  };

  return (
    <>
      {/* Fixed bottom-right trigger cluster */}
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5">
        <a
          href={getWhatsappUrl(dict.brand.whatsappPrefill)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1fb85a] text-white flex items-center justify-center shadow-lg shadow-black/40 transition-transform duration-200 hover:scale-105"
          aria-label={`WhatsApp ${WHATSAPP_DISPLAY}`}
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        </a>

        <button
          type="button"
          popoverTarget="quick-rfq-popover"
          popoverTargetAction="toggle"
          className="h-12 px-4 rounded-full bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-xs sm:text-sm shadow-lg shadow-black/40 hover:scale-105 transition-transform duration-200 inline-flex items-center gap-2 cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{dict.popover.buttonLabel}</span>
        </button>
      </div>

      {/* Native Popover API quick-inquiry card */}
      <div id="quick-rfq-popover" popover="auto" className="rfq-popover p-0 overflow-hidden">
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-border-subtle bg-bg-surface">
          <div>
            <h2 className="text-sm font-bold text-text-primary">{dict.popover.title}</h2>
            <p className="text-[11px] text-text-muted mt-0.5">{dict.popover.subtitle}</p>
          </div>
          <button
            type="button"
            popoverTarget="quick-rfq-popover"
            popoverTargetAction="hide"
            aria-label={dict.popover.close}
            className="p-1 rounded-md text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Direct email & WhatsApp links */}
          <div className="grid grid-cols-1 gap-2">
            <a
              href={mailHref}
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-brand-orange/15 border border-brand-orange/35 text-xs font-semibold text-brand-orange hover:bg-brand-orange hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{dict.popover.emailCta}</span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-xs font-semibold text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{dict.popover.waCta}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-text-muted">
            <span className="h-px flex-1 bg-border-subtle" />
            <span>{dict.popover.divider}</span>
            <span className="h-px flex-1 bg-border-subtle" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="field-group">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setPrepared(false);
                }}
                placeholder={dict.popover.emailPlaceholder}
                aria-label={dict.popover.emailPlaceholder}
                className="w-full px-3 py-2 bg-bg-deep border border-border-subtle rounded-md text-xs text-text-primary placeholder:text-text-muted focus:border-brand-orange outline-none transition-colors"
              />
            </div>

            <div>
              <input
                type="text"
                value={model}
                onChange={(e) => {
                  setModel(e.target.value);
                  setPrepared(false);
                }}
                placeholder={dict.popover.modelPlaceholder}
                aria-label={dict.popover.modelPlaceholder}
                className="w-full px-3 py-2 bg-bg-deep border border-border-subtle rounded-md text-xs text-text-primary placeholder:text-text-muted focus:border-brand-orange outline-none transition-colors"
              />
            </div>

            <div className="field-group">
              <textarea
                required
                rows={3}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  setPrepared(false);
                }}
                placeholder={dict.popover.notePlaceholder}
                aria-label={dict.popover.notePlaceholder}
                className="w-full px-3 py-2 bg-bg-deep border border-border-subtle rounded-md text-xs text-text-primary placeholder:text-text-muted focus:border-brand-orange outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              {dict.popover.submit}
            </button>

            {prepared && (
              <p className="text-[11px] text-emerald-400 leading-relaxed text-center">
                {dict.popover.sentNote}
              </p>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
