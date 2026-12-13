import React from 'react';
import { motion } from 'framer-motion';
import { SEOHead } from '../../seo/SEOHead';
import { PAGE_META } from '../../seo/routesMeta.js';
import { BUSINESS } from '../../seo/business.js';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  // Plain-language policy (TRUST-10). Describes what the site actually does: no analytics or ad trackers are installed.
  const policies = [
    {
      id: "01",
      category: "What we collect",
      title: "Only what you send us",
      content: "When you fill in a form, WhatsApp, call or email us, we receive the details you share: usually your name, phone number, email, business name and message. This website doesn't use analytics or advertising trackers."
    },
    {
      id: "02",
      category: "How we use it",
      title: "To reply and to do the work",
      content: "We use your details to answer your enquiry, send you a plan or quote, and deliver the services you choose. We only message you about your enquiry or our work together."
    },
    {
      id: "03",
      category: "Who sees it",
      title: "Our team, never sold",
      content: "Your details are seen by The BrandsWay team and stored in the everyday tools we use to run the business, such as email, WhatsApp and our website host. We never sell or rent your information."
    },
    {
      id: "04",
      category: "Other services",
      title: "Maps and embedded posts",
      content: "Some pages show a Google Map or Instagram posts. These load from Google or Instagram, and their own privacy policies apply to what they collect."
    },
    {
      id: "05",
      category: "Your choices",
      title: "Ask us any time",
      content: "You can ask us what details we hold about you, ask us to correct them, or ask us to delete them. Just email or WhatsApp us."
    }
  ];

  return (
    <div className="min-h-screen bg-[#080C12] text-[#EDE9E2] font-['Poppins',_sans-serif] selection:bg-[#C61407] selection:text-white">
      <SEOHead {...PAGE_META.privacy} />
      {/* Background Grid & Glow */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#C61407] blur-[150px] opacity-10 rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-24">
        {/* Header Section */}
        <header className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[1px] w-12 bg-[#C61407]" />
              <span className="text-[#C61407] uppercase tracking-[0.4em] text-[10px] font-black">
                Updated December 2026
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 italic">
              Privacy<span className="inline-block w-3"></span><span className="text-gray-600 font-medium not-italic">Policy.</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl leading-relaxed font-light">
              What we collect when you contact The BrandsWay, why we need it,
              and what you can ask us to do with it.
            </p>
          </motion.div>
        </header>

        {/* Policy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-white/5 pt-16">
          {policies.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-xs font-bold text-[#C61407] font-mono">{item.id}</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                  {item.category}
                </span>
              </div>
              <h3 className="text-2xl font-medium mb-4 group-hover:translate-x-2 transition-transform duration-300">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed font-light text-sm md:text-base">
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Rights Section with Dark Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-24 p-12 rounded-3xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 backdrop-blur-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 text-8xl font-black italic">BrandsWAY</div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl font-medium mb-6">Questions about your data?</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Email <a href={`mailto:${BUSINESS.email}`} className="text-white underline underline-offset-4">{BUSINESS.email}</a> or
              call {BUSINESS.telephoneDisplay}. We'll reply within working hours (Mon–Sat, 10 AM – 7 PM).
            </p>
          </div>
        </motion.div>

        {/* Footer Note */}
        <footer className="mt-20 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-12 text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">
          <div>© {new Date().getFullYear()} The BrandsWay, Aligarh</div>
          <div className="flex gap-8">
            <Link to="/terms-and-condition" className="hover:text-[#C61407] transition-colors">Terms &amp; Conditions</Link>
            <a href={`mailto:${BUSINESS.email}`} className="hover:text-[#C61407] transition-colors">Email us</a>
          </div>
        </footer>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;900&display=swap');
      `}</style>
    </div>
  );
};

export default PrivacyPolicy;