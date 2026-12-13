import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { waHref } from '../../seo/business.js';
import { CORE_SERVICES, EXTRA_SERVICES, BUDGET_OPTIONS } from '../../data/services.js';

const CONTACT_ENDPOINT = 'https://brands-way-react.vercel.app/contact';

const EMPTY = { name: '', phone: '', business: '', service: '', budget: '', email: '', message: '' };
const SERVICE_OPTIONS = [...CORE_SERVICES, ...EXTRA_SERVICES].map((s) => s.name).concat('Not sure yet');

/** Indian mobile numbers, with or without +91 / 0 and spaces or dashes. */
const isValidPhone = (value) => {
  const digits = value.replace(/\D/g, '');
  return /^(91|0)?[6-9]\d{9}$/.test(digits);
};

/** The same lead as a WhatsApp message: a fallback if sending fails, and a quick follow-up after it works. */
const whatsappSummary = (f) =>
  [
    `Hi BrandsWay, I'm ${f.name}${f.business ? ` from ${f.business}` : ''}.`,
    f.service && `Interested in: ${f.service}`,
    f.budget && `Monthly budget: ${f.budget}`,
    f.message && `\n${f.message}`,
  ]
    .filter(Boolean)
    .join('\n');

const inputClass =
  'w-full px-5 py-4 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-red-500/10 focus:border-[#C61407] transition-all outline-none text-sm';
const labelClass = 'text-[11px] font-bold uppercase tracking-widest text-gray-500 ml-1';

const Field = ({ id, label, optional, children }) => (
  <div className="space-y-2">
    <label htmlFor={id} className={labelClass}>
      {label} {optional ? <span className="normal-case tracking-normal font-medium text-gray-400">(optional)</span> : null}
    </label>
    {children}
  </div>
);

/**
 * Lead form (audit B5 Contact): Name, Phone/WhatsApp (required), Business, Service, Budget, Message, Email (optional).
 */
const ContactForm = () => {
  const [form, setForm] = useState(EMPTY);
  const [phoneError, setPhoneError] = useState('');
  const [state, setState] = useState({ status: 'idle', sent: null }); // idle | sending | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (e.target.name === 'phone') setPhoneError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidPhone(form.phone)) {
      setPhoneError('Please enter a 10-digit mobile number, e.g. 98765 43210.');
      return;
    }
    setState({ status: 'sending', sent: null });
    const lead = { ...form };
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...lead,
          // Older backend versions read only name/email/message.
          message: [
            `Phone/WhatsApp: ${lead.phone}`,
            lead.business && `Business: ${lead.business}`,
            lead.service && `Service: ${lead.service}`,
            lead.budget && `Budget: ${lead.budget}`,
            '',
            lead.message,
          ]
            .filter((l) => l !== '' && l != null)
            .join('\n'),
          details: lead.message,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) throw new Error(data.error || 'Send failed');
      setState({ status: 'success', sent: lead });
      setForm(EMPTY);
    } catch {
      setState({ status: 'error', sent: lead });
    }
  };

  if (state.status === 'success') {
    return (
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 h-full flex flex-col items-start justify-center" role="status">
        <CheckCircle2 className="w-12 h-12 text-green-600 mb-5" aria-hidden />
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Thanks, {state.sent.name.split(' ')[0]}! We've got your details.</h2>
        <p className="text-gray-600 leading-relaxed mb-8">
          We'll call or WhatsApp you on <span className="font-semibold text-gray-900">{state.sent.phone}</span> within working hours
          (Mon–Sat, 10 AM – 7 PM). Want a faster reply? Send the same details on WhatsApp now.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={waHref(whatsappSummary(state.sent))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#1ebe5a] transition-colors"
          >
            <FaWhatsapp className="w-5 h-5" aria-hidden /> Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setState({ status: 'idle', sent: null })}
            className="px-6 py-3 rounded-full border-2 border-gray-900 text-gray-900 font-semibold text-sm hover:bg-gray-900 hover:text-white transition-colors"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const sending = state.status === 'sending';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 h-full"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field id="cf-name" label="Your name">
            <input id="cf-name" type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} placeholder="e.g. Rahul Sharma" required className={inputClass} />
          </Field>
          <Field id="cf-phone" label="Phone / WhatsApp">
            <input
              id="cf-phone"
              type="tel"
              name="phone"
              inputMode="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="98765 43210"
              required
              aria-invalid={!!phoneError}
              aria-describedby={phoneError ? 'cf-phone-error' : undefined}
              className={`${inputClass} ${phoneError ? '!border-red-500' : ''}`}
            />
            {phoneError ? <p id="cf-phone-error" className="text-xs text-red-600 ml-1">{phoneError}</p> : null}
          </Field>
        </div>

        <Field id="cf-business" label="Business name" optional>
          <input id="cf-business" type="text" name="business" autoComplete="organization" value={form.business} onChange={handleChange} placeholder="e.g. Sharma Sweets, Civil Lines" className={inputClass} />
        </Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field id="cf-service" label="What do you need?">
            <select id="cf-service" name="service" value={form.service} onChange={handleChange} required className={`${inputClass} appearance-none cursor-pointer`}>
              <option value="" disabled>Choose a service</option>
              {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
          <Field id="cf-budget" label="Monthly budget" optional>
            <select id="cf-budget" name="budget" value={form.budget} onChange={handleChange} className={`${inputClass} appearance-none cursor-pointer`}>
              <option value="">Choose a range</option>
              {BUDGET_OPTIONS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </Field>
        </div>

        <Field id="cf-message" label="Tell us a little about your business" optional>
          <textarea id="cf-message" rows={4} name="message" value={form.message} onChange={handleChange} placeholder="What do you sell, and what would you like more of: calls, walk-ins, admissions, orders?" className={`${inputClass} resize-none`} />
        </Field>

        <Field id="cf-email" label="Email" optional>
          <input id="cf-email" type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
        </Field>

        {state.status === 'error' && (
          <div className="p-4 rounded-xl text-sm bg-red-50 text-red-700 border border-red-200" role="alert">
            <p className="mb-3">Sorry, the form didn't send. Please send the same details on WhatsApp instead. It only takes a tap.</p>
            <a
              href={waHref(whatsappSummary(state.sent))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full font-semibold text-sm"
            >
              <FaWhatsapp className="w-4 h-4" aria-hidden /> Send on WhatsApp
            </a>
          </div>
        )}

        <button
          type="submit"
          disabled={sending}
          className={`w-full min-h-[52px] py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 transition-all ${
            sending ? 'bg-gray-400 cursor-not-allowed text-white' : 'bg-[#C61407] text-white hover:bg-red-700'
          }`}
        >
          {sending ? 'Sending…' : 'Get my free marketing check-up'} <Send size={16} aria-hidden />
        </button>
        <p className="text-xs text-gray-500 text-center">We reply within working hours, Mon–Sat, 10 AM – 7 PM.</p>
      </form>
    </motion.div>
  );
};

export default ContactForm;
