import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

/** Facts a visitor can check: where we are and when we're open (replaces the stock-photo face stack, TRUST-01). */
const LocalProof = () => (
  <div className="flex flex-col gap-1.5 text-xs text-gray-600 leading-snug">
    <p>
      <span className="font-bold text-black">Office:</span> Grand Bazaar, 1st Floor, Lal Diggi Road, Aligarh
    </p>
    <p>
      <span className="font-bold text-black">Open:</span> Mon–Sat, 10 AM – 7 PM
    </p>
  </div>
);

// Verifiable facts only (TRUST-06). Add client counts or a Google rating here once confirmed.
const facts = [
  { value: "5", label: "Core services" },
  { value: "Aligarh", label: "Local team" },
  { value: "Monthly", label: "Clear reports" },
];

const Hero = ({ onSeeImpactClick }) => {
  // Only what we actually offer (audit B3). The homepage rebuild in Phase 5 replaces this marquee.
  const platforms = [
    "Social Media Marketing", "SEO & Local SEO", "Meta & Google Ads", "Branding & Design",
    "AI & WhatsApp Automation", "Reels & Content", "Website Development",
  ];

  const marqueeItems = [...platforms, ...platforms];

  return (
    <section className="relative min-h-screen w-full flex flex-col font-['Poppins',_sans-serif] overflow-hidden">
      {/* Primary H1 for SEO — visible headlines below are H2 for accessible hierarchy (single H1 rule). */}
      <h1 className="sr-only">
        Aligarh's growth marketing agency for schools, coaching institutes &amp; local brands
      </h1>

      {/* ── Background layers ── */}
      <div
        className="absolute inset-0 z-0 hero-bg-attach"
        style={{
          backgroundImage: 'url(/hero/bg2.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 z-0"
        style={{ backgroundColor: 'rgba(255,255,255,0.6)', mixBlendMode: 'lighten' }}
      />
      <div className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(100,149,237,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(100,149,237,0.4) 1px, transparent 1px)`,
          backgroundSize: '56px 56px',
        }}
      />
      <div className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.06) 0%, rgba(198,20,7,0.04) 100%)' }}
      />


      {/* ── MOBILE layout ── */}
      <div className="relative z-10 lg:hidden flex flex-col flex-1 px-5 sm:px-8 pt-24 pb-6 gap-8">

        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative inline-flex items-center gap-2 mt-4 self-start 
             bg-black text-white text-[10px] font-bold uppercase 
             tracking-widest px-3.5 py-1.5 rounded-full"
          style={{ isolation: 'isolate' }}
        >
          {/* Animated rotating gradient border */}
          <span
            className="absolute -inset-[1px] rounded-full animate-spin-slow"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0%, white 10%, transparent 20%, transparent 100%)',
              zIndex: -1
            }}
          />

          {/* Inner black background to create border effect */}
          <span className="absolute inset-0 rounded-full bg-black" style={{ zIndex: 0 }} />

          {/* Red pulse dot */}
          <span className="w-1.5 h-1.5 rounded-full bg-[#C61407] animate-pulse relative z-10" />

          {/* Text */}
          <span className="relative z-10">
            Available for new projects
          </span>
        </motion.span>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-[28px] sm:text-4xl font-black text-black leading-[1.25] tracking-tight"
        >
          We Shape the
          <br />
          <span className="text-[#C61407]">Perfect Solution</span>
          <br />
          <span className="text-gray-500 font-medium text-[22px] sm:text-3xl">You Think – We Create</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-600 text-sm sm:text-base leading-relaxed -mt-2"
        >
          Strategic marketing, powerful design, and performance systems built to scale your business faster.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap gap-3"
        >
          <Link to={"/contact-us"} className="flex items-center gap-2 bg-[#C61407] text-white px-5 py-3 rounded-full font-semibold text-sm hover:bg-red-800 transition-all shadow-lg shadow-red-200/60 active:scale-95">
            Request Proposal
          </Link>
          <button onClick={onSeeImpactClick} className="px-6 py-3 rounded-full border-2 border-gray-900 text-gray-900 font-semibold text-sm hover:bg-gray-900 hover:text-white transition-all active:scale-95">
            See Our Impact
          </button>
        </motion.div>

        {/* Avatars */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <LocalProof />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex items-center gap-6 pt-5 border-t border-gray-200"
        >
          {facts.map((stat, i) => (
            <React.Fragment key={stat.label}>
              {i > 0 && <div className="w-px h-8 bg-gray-200" />}
              <div>
                <p className="text-xl font-black text-black leading-none">{stat.value}</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{stat.label}</p>
              </div>
            </React.Fragment>
          ))}
        </motion.div>
      </div>

      {/* ── DESKTOP layout ── */}
      <div className="relative z-10 hidden lg:flex flex-1 items-center max-w-7xl mx-auto w-full px-12 xl:px-16" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <div className="grid grid-cols-2 gap-0 w-full items-center" style={{ minHeight: 'calc(100vh - 200px)' }}>

          {/* LEFT column */}
          <div className="flex flex-col justify-center gap-8 pr-16 border-r border-gray-200/80 h-full py-12">

            {/* Est. tag */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-600"
            >
              Est. 2024
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-700 text-base leading-relaxed max-w-xs"
            >
              Strategic marketing, powerful design, and performance systems built to scale your business faster.
            </motion.p>

            {/* Avatars */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <LocalProof />
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-8 pt-6 border-t border-gray-200"
            >
              {facts.map((stat, i) => (
                <React.Fragment key={stat.label}>
                  {i > 0 && <div className="w-px h-10 bg-gray-200" />}
                  <div>
                    <p className="text-3xl font-black text-black leading-none">{stat.value}</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{stat.label}</p>
                  </div>
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* RIGHT column */}
          <div className="flex flex-col justify-center pl-16 h-full py-12 gap-8">

            {/* Available badge */}
            <motion.span
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 self-start bg-black text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full"
            >
              <span className="w-2 h-2 rounded-full bg-[#C61407] animate-pulse" />
              Available for new projects
            </motion.span>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl xl:text-6xl font-light md:font-thin text-black leading-[1.1] tracking-tight"
            >
              We Shape the
              <br />
              <span className="text-[#C61407]">Perfect Solution</span>
              <br />
              <span className="text-gray-500 font-semibold text-4xl xl:text-5xl">
                You Think – We Create
              </span>
            </motion.h2>

            {/* Sub-line */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-gray-500 uppercase tracking-widest font-medium"
            >
              — For schools, coaching institutes & local brands in Aligarh
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="flex flex-wrap gap-3"
            >
              <Link to={"/contact-us"} className="flex items-center gap-2 bg-[#C61407] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-red-800 transition-all shadow-lg shadow-red-200/60 active:scale-95">
                Request Proposal
              </Link>
              <button onClick={onSeeImpactClick} className="px-7 py-3 rounded-full border-2 border-gray-900 text-gray-900 font-semibold text-sm hover:bg-gray-900 hover:text-white transition-all active:scale-95">
                See Our Impact
              </button>
            </motion.div>
          </div>

        </div>
      </div>

      {/* ── MARQUEE — pinned to bottom ── */}
      <div className="relative z-10 w-full border-t border-gray-200 bg-white/70 backdrop-blur-sm py-4 overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 z-10"
          style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.95), transparent)' }} />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 z-10"
          style={{ background: 'linear-gradient(to left, rgba(255,255,255,0.95), transparent)' }} />

        <div className="marquee-track flex items-center gap-8">
          {marqueeItems.map((name, i) => (
            <React.Fragment key={i}>
              <span className="text-[11px] sm:text-xs font-black text-gray-800 hover:text-[#C61407] transition-colors cursor-default tracking-[0.2em] uppercase whitespace-nowrap">
                {name}
              </span>
              <span className="text-[#C61407] font-black text-base select-none leading-none">·</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;900&display=swap');
        /* Mobile: scroll attachment reduces jank vs fixed backgrounds (Core Web Vitals / INP). */
        @media (max-width: 1023px) {
          .hero-bg-attach { background-attachment: scroll !important; }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee-scroll 35s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        @keyframes marquee-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default Hero;