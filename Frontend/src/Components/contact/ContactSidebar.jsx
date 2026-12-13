import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS, telHref, waHref, addressLines, mapsEmbedSrc, mapsLink, HOURS_DISPLAY } from '../../seo/business.js';

const ContactSidebar = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="space-y-8 h-full flex flex-col"
    >
      {/* Top Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#C61407]">
            <MapPin size={18} />
            <h4 className="font-bold text-sm">Office</h4>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            {addressLines().map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </p>
          <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-gray-900 hover:text-[#C61407] transition-colors">
            {BUSINESS.gbpUrl ? "Google reviews & directions" : "Get directions"} <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#C61407]">
            <Mail size={18} />
            <h4 className="font-bold text-sm">Contact</h4>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            <a href={`mailto:${BUSINESS.email}`} className="hover:text-[#C61407] transition-colors">{BUSINESS.email}</a><br />
            <a href={telHref()} className="hover:text-[#C61407] transition-colors">{BUSINESS.telephoneDisplay}</a>
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-2">
            <Clock size={16} className="text-[#C61407]" aria-hidden /> {HOURS_DISPLAY}
          </p>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="relative rounded-3xl overflow-hidden bg-gray-200 aspect-video lg:aspect-square flex-grow grayscale hover:grayscale-0 transition-all duration-700 border border-gray-100 shadow-sm">
        <iframe 
          src={mapsEmbedSrc()} 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Map: The BrandsWay office, Grand Bazaar, Lal Diggi Road, Aligarh"
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-8 h-8 bg-[#C61407] rounded-full flex items-center justify-center text-white shadow-xl animate-bounce">
            <MapPin size={16} fill="white" />
          </div>
        </div>
      </div>

      {/* Live Call CTA */}
      <div className="bg-[#C61407] p-8 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-red-500/20">
        <div className="text-center md:text-left">
          <h4 className="text-lg font-bold mb-1">Prefer to talk?</h4>
          <p className="text-white/80 text-xs">Message us on WhatsApp and pick a time that suits you for a short call.</p>
        </div>
        <motion.a 
          href={waHref("Hi BrandsWay, I'd like to schedule a short call about my business.")}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -2 }}
          className="inline-flex items-center gap-2 bg-white text-[#C61407] px-6 py-3 rounded-xl font-bold text-xs whitespace-nowrap"
        >
          <FaWhatsapp size={16} aria-hidden /> Schedule a call
        </motion.a>
      </div>
    </motion.div>
  );
};

export default ContactSidebar;