import React from 'react';
import { motion } from 'framer-motion';
import { SEOHead } from '../../seo/SEOHead';
import { PAGE_META } from '../../seo/routesMeta.js';
import { BUSINESS } from '../../seo/business.js';

const TermsAndConditions = () => {
  // Plain-language terms (TRUST-10). Your signed plan or proposal has the specific details and takes priority.
  const sections = [
    {
      title: "01. About these terms",
      content: "These terms apply when you use thebrandsway.com or work with The BrandsWay, Grand Bazaar, 1st Floor, Lal Diggi Road, Aligarh. The plan or proposal we agree with you sets out the specific work, timelines and price. If it says something different from this page, the plan or proposal applies."
    },
    {
      title: "02. Our services",
      content: "We deliver the work described in your plan, such as social media, SEO, ads, branding, websites or automation. Marketing results depend on things outside our control, like your budget, competition and changes by Google, Meta or Instagram. So we don't promise exact numbers, but we report honestly every month on what's working and what we're changing."
    },
    {
      title: "03. What we need from you",
      content: "Good work needs quick feedback, approvals and access to the accounts, photos and information we ask for. If these are delayed, timelines move too. Anything you send us to use (logos, photos, text) should be yours to share."
    },
    {
      title: "04. Fees and ad budgets",
      content: "Our fees are as agreed in your plan. Money spent on Google or Meta ads is your ad budget, separate from our fee, unless your plan says otherwise."
    },
    {
      title: "05. Who owns the work",
      content: "Once your invoices are paid, the final designs, videos and content we make for you are yours to use. Early drafts and ideas we didn't use stay with us. We may show finished work in our portfolio; just tell us if you'd rather we didn't."
    },
    {
      title: "06. Limits",
      content: "We're not responsible for indirect losses, or for decisions made by platforms such as Google, Meta, Instagram or WhatsApp (for example account restrictions or algorithm changes)."
    }
  ];

  return (
    <div className="min-h-screen bg-[#080C12] text-[#EDE9E2] font-['Poppins',_sans-serif] selection:bg-[#C61407] selection:text-white">
      <SEOHead {...PAGE_META.terms} />
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#C61407] blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[#C61407] opacity-50 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-20">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center lg:text-left"
        >
          <span className="text-[#C61407] uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">
            Legal
          </span>
          <h1 className="text-4xl md:text-6xl font-medium font-black tracking-tight mb-6">
            Terms & <span className="text-gray-500">Conditions</span>
          </h1>
          <div className="h-1 w-20 bg-[#C61407] mb-8 mx-auto lg:mx-0" />
          <p className="text-gray-400 text-sm md:text-base max-w-2xl leading-relaxed">
            Last updated: December 2026. The simple rules for working together, written in plain words.
          </p>
        </motion.div>

        {/* Content Sections */}
        <div className="space-y-16">
          {sections.map((section, index) => (
            <motion.section 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group border-l border-white/10 pl-8 hover:border-[#C61407] transition-colors duration-500"
            >
              <h2 className="text-xl font-bold mb-4 group-hover:text-[#C61407] transition-colors">
                {section.title}
              </h2>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base font-light">
                {section.content}
              </p>
            </motion.section>
          ))}
        </div>

        {/* Footer/Contact */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-24 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center"
        >
          <h3 className="text-lg font-bold mb-2">Questions about these terms?</h3>
          <p className="text-gray-400 text-sm mb-6">Email or WhatsApp us and we'll explain anything you're unsure about.</p>
          <a 
            href={`mailto:${BUSINESS.email}`} 
            className="inline-block px-8 py-3 bg-[#C61407] text-white rounded-full font-medium text-xs uppercase tracking-widest hover:bg-red-800 transition-all active:scale-95 shadow-lg shadow-red-900/20"
          >
            Email us
          </a>
        </motion.div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;900&display=swap');
      `}</style>
    </div>
  );
};

export default TermsAndConditions;