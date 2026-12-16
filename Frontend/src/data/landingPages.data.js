/**
 * Service landing pages (audit B3 + SEO-10).
 * Every page follows one structure: problem → what we do → deliverables → process →
 * case study (only if an approved client has results) → plans from ₹X → visible FAQs → CTA.
 *
 * DRAFT COPY: the owner reviews the wording, prices and plan contents before launch.
 */

/** Rendered as routes, prerendered and listed in the sitemap, in this order. */
export const LANDING_PAGE_ORDER = [
  "/social-media-marketing-aligarh",
  "/seo-company-aligarh",
  "/performance-marketing-agency-aligarh",
  "/branding-agency-aligarh",
  "/ai-automation-agency-aligarh",
  "/website-development-company-aligarh",
  "/digital-marketing-agency-aligarh",
];

/** Country-wide page (owner request, 16 Dec 2026). Kept out of LANDING_PAGE_ORDER, which means "in Aligarh". */
export const INDIA_PAGE_PATH = "/digital-marketing-agency-india";

/** Every page that uses the SeoServiceLanding template (routes, preload, sitemap, share images). */
export const ALL_LANDING_PATHS = [...LANDING_PAGE_ORDER, INDIA_PAGE_PATH];

/** "SEO & Local SEO in Aligarh", "Digital Marketing in India". */
export const landingLabel = (page) => `${page.serviceName} in ${page.place || "Aligarh"}`;

/** Old URLs → new home (301 in .htaccess, <Navigate> in the app). */
export const LANDING_REDIRECTS = {
  "/google-ads-agency-aligarh": "/performance-marketing-agency-aligarh",
  "/pr-agency-aligarh": "/branding-agency-aligarh",
};

export const LANDING_PAGES = {
  /* ───────────────────────── 1. SOCIAL MEDIA ───────────────────────── */
  "/social-media-marketing-aligarh": {
    path: "/social-media-marketing-aligarh",
    serviceName: "Social Media Marketing",
    metaTitle: "Social Media Marketing Agency in Aligarh | BrandsWay",
    metaDescription:
      "Reels, posts & page management that bring enquiries. Professional shoots, content calendar and monthly reports. Plans from ₹8,000/month.",
    eyebrow: "Social Media Marketing & Optimisation",
    h1: "Social media marketing in Aligarh that brings enquiries, not just likes",
    subheading:
      "We plan, shoot, edit and post your reels and creatives every month, manage your Instagram and Facebook pages, and show you in a simple report what's bringing customers in.",
    problem: {
      title: "Posting every day isn't the same as getting customers",
      paragraphs: [
        "Most businesses in Aligarh know they should be on Instagram. The trouble starts after that: someone in the shop posts when they get time, the photos are taken on a phone in bad light, and nobody knows which posts actually led to a call or a walk-in. After a few months the page goes quiet and it feels like social media \"doesn't work\" for your kind of business.",
        "It usually does work. What's missing is a plan, consistent quality and someone who looks at the numbers. Parents choosing a school, students choosing a coaching institute, families choosing a restaurant: almost all of them check your Instagram before they decide. A page that looks active, clear and trustworthy wins that moment.",
      ],
    },
    whatWeDo: {
      title: "What we do for your pages",
      intro: "One team handles your social media from idea to report, so you don't have to chase five freelancers.",
      items: [
        { title: "Monthly content plan", body: "Before the month starts you get a calendar of posts and reels built around your offers, admissions, festivals and events. Nothing goes live without your approval." },
        { title: "Professional shoots", body: "We come to your shop, school or restaurant and shoot reels and photos with proper lighting and sound, then edit them for Instagram and Facebook." },
        { title: "Designed creatives", body: "Posters, carousels and stories in your brand colours, written in the language your customers use: English, Hindi or Hinglish." },
        { title: "Page management & optimisation", body: "Profile, bio, highlights, link-in-bio and pinned posts set up so a new visitor understands what you offer and how to contact you within seconds." },
        { title: "Replies & enquiries", body: "We help you set up quick replies and a simple system so comments and DMs that ask about prices or admissions don't go unanswered." },
        { title: "Boosting what works", body: "When a reel performs well organically, we can put a small ad budget behind it to reach more people nearby (ad spend paid separately to Meta)." },
      ],
    },
    deliverables: {
      title: "What you get each month",
      items: [
        "A content calendar shared in advance for your approval",
        "Designed posts and edited reels, the number depending on your plan",
        "Shoot sessions at your location (Starter plan and above)",
        "Captions, hashtags and posting at the right times",
        "Profile, highlights and bio kept up to date",
        "A one-page report: reach, followers, top posts and enquiries",
      ],
    },
    process: {
      title: "How we work",
      steps: [
        { title: "Free check-up", body: "We look at your current pages and competitors and tell you honestly what's working and what isn't." },
        { title: "Plan & shoot", body: "We agree goals for the first 90 days, build the calendar and schedule the first shoot." },
        { title: "Publish & reply", body: "Content goes out on schedule; we watch comments and messages so leads are picked up quickly." },
        { title: "Report & improve", body: "Every month you see what worked. We do more of it and drop what didn't." },
      ],
    },
    pricing: { from: "₹8,000", note: "Lite plan for small shops. Reels and shoots start with Starter at ₹12,000/month." },
    caseStudyClient: "barkaas",
    faqs: [
      { question: "Which platforms do you manage?", answer: "Mainly Instagram and Facebook, because that's where most local customers in Aligarh discover businesses. We can also post to YouTube Shorts and LinkedIn if they suit your audience." },
      { question: "Do I need to give you content?", answer: "No. We shoot and create the content ourselves. It helps if you share upcoming offers, events and photos from your day-to-day, but it isn't required." },
      { question: "Will you post without asking me?", answer: "No. You approve the monthly calendar and can ask for changes before anything goes live." },
      { question: "How soon will I see results?", answer: "Your page will look more active and professional from the first month. Steady growth in reach and enquiries usually builds over two to three months of consistent posting." },
      { question: "Is running ads included?", answer: "Boosting top posts can be added to any plan. Full ad campaigns for leads are part of our Performance Marketing service. Ad spend is always paid separately to Meta." },
      { question: "Can you post in Hindi or Hinglish?", answer: "Yes. We write in whatever language your customers respond to best, and often mix English and Hindi." },
    ],
    relatedPaths: ["/performance-marketing-agency-aligarh", "/branding-agency-aligarh", "/pricing"],
  },

  /* ───────────────────────── 2. SEO & LOCAL SEO ───────────────────────── */
  "/seo-company-aligarh": {
    path: "/seo-company-aligarh",
    serviceName: "SEO & Local SEO",
    metaTitle: "SEO & Local SEO Company in Aligarh | The BrandsWay",
    metaDescription:
      "Rank on Google & Maps in Aligarh. Google Business Profile, reviews and website SEO that bring calls and walk-ins.",
    eyebrow: "SEO & Local SEO · Google Business Profile",
    h1: "SEO & local SEO in Aligarh: get found on Google and Maps",
    subheading:
      "When someone nearby searches for a business like yours, we help you show up in the map results and on Google with a profile and website that make them call.",
    problem: {
      title: "Customers are searching. Are they finding you?",
      paragraphs: [
        "Think about how people find a coaching centre, clinic, restaurant or shop today. They type \"best coaching in Aligarh\" or \"restaurant near me\" into Google and pick from the first few results on the map. If your Google Business Profile is incomplete, has old photos and few reviews, those customers go to the business above you, often without ever knowing you exist.",
        "Your website matters too. A slow site with no clear information about your services, location and prices won't rank well, and visitors who do land on it leave quickly. SEO fixes both sides: being found, and being chosen once you're found.",
      ],
    },
    whatWeDo: {
      title: "What we do",
      intro: "We start with local search, because for most Aligarh businesses that's where the quickest wins are, and then build up your website's rankings.",
      items: [
        { title: "Google Business Profile set-up & care", body: "Correct categories, services, hours, photos and description; regular posts and offers; questions answered, so your profile looks active and trustworthy." },
        { title: "Reviews system", body: "A simple way for happy customers to leave a Google review (QR card, WhatsApp link), plus polite, professional replies to every review." },
        { title: "Local listings", body: "Your name, address and phone made consistent across directories like Justdial and other local listings, which helps Google trust your details." },
        { title: "Website SEO", body: "Page titles, headings, speed, mobile usability and the technical basics fixed so Google can read and rank your site." },
        { title: "Content that answers searches", body: "Service and location pages, and helpful articles that match what people in Aligarh actually type into Google." },
        { title: "Tracking", body: "Calls, direction requests and website visits from Google tracked so you can see the effect, not just rankings." },
      ],
    },
    extraSections: [
      {
        title: "Local SEO and Google Business Profile, explained simply",
        paragraphs: [
          "Your Google Business Profile is the box with your name, photos, reviews and a \"Call\" button that appears on Google Search and Maps. For local businesses it often brings more calls than the website itself. Google decides who to show there based mainly on three things: how relevant your profile is to the search, how close you are to the person searching, and how well known and well reviewed your business is.",
          "You can't change your distance, but you can do a lot about the other two. A complete profile with the right categories, regular updates, real photos and a steady flow of genuine reviews tells Google you're an active, trusted business. We never buy or fake reviews; that breaks Google's rules and can get a profile suspended.",
        ],
      },
    ],
    deliverables: {
      title: "What you get",
      items: [
        "Google Business Profile audit and full optimisation",
        "Regular Google posts and photo updates",
        "Review request kit (QR code and WhatsApp message) and review replies",
        "Consistent business listings across key local directories",
        "On-page and technical SEO fixes for your website",
        "Monthly report: calls, directions, searches and rankings",
      ],
    },
    process: {
      title: "How we work",
      steps: [
        { title: "Audit", body: "We check your Google profile, website and the competitors who rank above you." },
        { title: "Fix the foundations", body: "Profile, listings and website basics corrected in the first month." },
        { title: "Build trust", body: "Reviews, posts and content added steadily every month." },
        { title: "Measure", body: "Monthly report on calls, direction requests, visits and rankings." },
      ],
    },
    pricing: { from: "₹8,000", note: "Google Business Profile care is included from the Lite plan; full local SEO from Growth at ₹20,000/month." },
    caseStudyClient: null,
    faqs: [
      { question: "How long does SEO take?", answer: "Google Business Profile improvements can show within weeks. Website rankings usually take three to six months, depending on how competitive your category is in Aligarh." },
      { question: "Do you guarantee first position on Google?", answer: "No honest agency can, because Google decides rankings. We focus on the things that reliably improve visibility and show you the results every month." },
      { question: "I don't have a website. Can you still help?", answer: "Yes. Many local businesses get most of their calls from the Google Business Profile alone. We can also build a simple website when you're ready." },
      { question: "Will you buy reviews for us?", answer: "No. Fake reviews break Google's rules and can get your profile suspended. We help you collect genuine reviews from real customers." },
      { question: "My profile is suspended or shows wrong details. Can you fix it?", answer: "Usually, yes. We help correct details and go through Google's verification or reinstatement steps." },
      { question: "Do you work with businesses outside Aligarh?", answer: "Yes. We work with brands wherever they are, and plan and report over WhatsApp and video calls." },
    ],
    relatedPaths: ["/website-development-company-aligarh", "/social-media-marketing-aligarh", "/pricing"],
  },

  /* ───────────────────────── 3. PERFORMANCE MARKETING ───────────────────────── */
  "/performance-marketing-agency-aligarh": {
    path: "/performance-marketing-agency-aligarh",
    serviceName: "Performance Marketing",
    metaTitle: "Meta & Google Ads Agency in Aligarh | The BrandsWay",
    metaDescription:
      "Lead-focused Facebook, Instagram & Google ads for Aligarh businesses. Clear tracking, cost-per-lead reports.",
    eyebrow: "Performance Marketing · Meta & Google Ads",
    h1: "Meta & Google ads in Aligarh that bring leads you can count",
    subheading:
      "Facebook, Instagram and Google ad campaigns built around one number: how much it costs you to get a real enquiry. Clear tracking, clear reports.",
    problem: {
      title: "Boosting posts isn't an ad strategy",
      paragraphs: [
        "Many businesses try ads by pressing \"Boost\" on a post. The post gets views and a few likes, money is spent, and there's no way to know whether a single customer came from it. Others hand their account to someone who sends a screenshot of \"impressions\" each month. Either way, the question that matters goes unanswered: how many enquiries did we get, and what did each one cost?",
        "Done properly, ads are the fastest way to bring new enquiries: admissions for a school or coaching institute, table bookings for a restaurant, appointments for a clinic. The difference is in the targeting, the creative, the landing page or form, and above all in tracking every lead.",
      ],
    },
    whatWeDo: {
      title: "What we do",
      intro: "We run campaigns on Meta (Facebook and Instagram) and Google, choosing the channel that fits how your customers look for you.",
      items: [
        { title: "Lead campaigns on Meta", body: "Instagram and Facebook ads with instant forms or WhatsApp click-to-chat, targeted to the right age, interests and area around Aligarh." },
        { title: "Google Search ads", body: "Show up at the top when people search for what you offer, such as \"NEET coaching Aligarh\", and pay only when they click." },
        { title: "Ad creatives", body: "Scroll-stopping reels and images made for ads, tested against each other so the budget goes to what works." },
        { title: "Tracking set-up", body: "Meta Pixel, conversion tracking and lead sheets set up so every enquiry is counted and traced to its ad." },
        { title: "Lead follow-up", body: "Leads delivered instantly to your WhatsApp or a shared sheet, so your team can call while the person is still interested." },
        { title: "Weekly optimisation", body: "We pause weak ads, shift budget to strong ones and refine targeting every week." },
      ],
    },
    deliverables: {
      title: "What you get",
      items: [
        "Campaign plan with budget advice for your goal",
        "Ad account, pixel and conversion tracking set-up",
        "Ad creatives (reels and images) and ad copy",
        "Lead forms or WhatsApp click-to-chat campaigns",
        "Leads sent to your phone or a shared sheet",
        "Monthly report: spend, leads and cost per lead",
      ],
    },
    process: {
      title: "How we work",
      steps: [
        { title: "Goal & budget", body: "We agree what a good lead is for you and a sensible test budget." },
        { title: "Set-up", body: "Tracking, audiences, creatives and forms built and checked." },
        { title: "Test", body: "We run several ads side by side in the first weeks to learn what works." },
        { title: "Scale", body: "Budget moves to the best ads; cost per lead is reported every month." },
      ],
    },
    pricing: { from: "₹12,000", note: "Ads management is included from the Starter plan. Ad spend is paid directly to Meta or Google." },
    caseStudyClient: null,
    faqs: [
      { question: "How much should I spend on ads?", answer: "It depends on your goal and category. For most local campaigns we suggest starting with a modest monthly test budget and increasing it once we know your cost per lead. We'll recommend a figure after the free check-up." },
      { question: "Is the ad budget included in your fee?", answer: "No. Ad spend is paid directly to Meta or Google from your own account, so you can always see exactly where it goes. Our fee covers planning, creatives and management." },
      { question: "Meta ads or Google ads: which is better?", answer: "Google is best when people already search for what you sell. Meta is best for reaching people nearby who aren't searching yet, like parents before admissions season. Many businesses use both." },
      { question: "How quickly will I get leads?", answer: "Campaigns usually start bringing enquiries within the first one to two weeks. The cost per lead typically improves over the first month as we test and optimise." },
      { question: "Who owns the ad account?", answer: "You do. We set campaigns up in your business account and work with partner access, so you keep everything if we ever stop working together." },
      { question: "Can you run admissions campaigns for schools and coaching institutes?", answer: "Yes, this is one of our main areas. We plan campaigns around your admission dates and results announcements." },
    ],
    relatedPaths: ["/social-media-marketing-aligarh", "/ai-automation-agency-aligarh", "/pricing"],
  },

  /* ───────────────────────── 4. BRANDING & DESIGN ───────────────────────── */
  "/branding-agency-aligarh": {
    path: "/branding-agency-aligarh",
    serviceName: "Branding & Design",
    metaTitle: "Branding & Design Agency in Aligarh | The BrandsWay",
    metaDescription:
      "Logo, brand identity, brochures & social media design that make your business look premium.",
    eyebrow: "Branding & Design",
    h1: "Branding & design in Aligarh that makes your business look premium",
    subheading:
      "Logo, colours, brochures, signboards and social media designs that look like they belong to one confident brand, so customers trust you before they've even walked in.",
    problem: {
      title: "People judge your business by how it looks",
      paragraphs: [
        "Before anyone reads your prices or speaks to your staff, they've already formed an opinion from your logo, your signboard, your Instagram grid and the flyer someone handed them. When these all look different, or look homemade, a business can seem smaller and less reliable than it really is, and customers quietly choose the competitor that looks more established.",
        "Good branding fixes this. It doesn't have to be expensive or complicated: a clear logo, a few brand colours and fonts used the same way everywhere, and a tone of voice that sounds like you. Once that's in place, every post, banner and brochure works harder, because each one builds on the last.",
      ],
    },
    whatWeDo: {
      title: "What we design",
      intro: "From a brand-new identity to a refresh of something that has grown messy over the years.",
      items: [
        { title: "Logo & identity", body: "A logo that works on a signboard, a visiting card and an Instagram profile picture, with colours and fonts to match." },
        { title: "Brand guide", body: "A short, practical guide showing how to use your logo, colours and fonts, so anyone who designs for you stays consistent." },
        { title: "Print & signage", body: "Visiting cards, brochures, flyers, banners, standees, menus and signboards, designed ready for your printer." },
        { title: "Social media templates", body: "Post and story templates so your Instagram grid looks like one brand month after month." },
        { title: "Launch & announcements", body: "Opening launches, new branches, results and achievements, designed and written so local media and your community take notice." },
        { title: "Packaging & labels", body: "Boxes, labels and bags for food, fashion and retail products." },
      ],
    },
    deliverables: {
      title: "What you get",
      items: [
        "Logo in all the formats you need (print, web, social)",
        "Colour palette and font choices",
        "A simple brand guide (PDF)",
        "Designs for the print and digital items we agree",
        "Editable social media templates",
        "Final files that are yours to keep",
      ],
    },
    process: {
      title: "How we work",
      steps: [
        { title: "Understand", body: "A conversation about your business, customers and the feeling you want your brand to give." },
        { title: "Concepts", body: "A few distinct design directions to choose from." },
        { title: "Refine", body: "We develop the chosen direction with your feedback." },
        { title: "Deliver", body: "Final files, brand guide and the designs you need, ready to use." },
      ],
    },
    pricing: { from: "₹8,000", note: "Ongoing design is part of every monthly plan. One-time logo and identity projects are quoted after a short call." },
    caseStudyClient: "islamic-mission-school",
    faqs: [
      { question: "How long does a logo and identity take?", answer: "Usually two to three weeks, depending on how quickly feedback comes back. Simple design jobs like flyers take a few days." },
      { question: "Can you refresh my existing logo instead of starting over?", answer: "Yes. If customers already recognise your logo, a careful refresh often works better than a complete change." },
      { question: "Will I own the final designs?", answer: "Yes. Once the project is paid for, the final files are yours to use however you like." },
      { question: "Do you also print?", answer: "We prepare print-ready files and can recommend trusted printers in Aligarh, or work with your own printer." },
      { question: "Do you handle press releases or launches?", answer: "We design and write launch announcements and help share them with local media and community pages. We don't promise coverage in national publications." },
    ],
    relatedPaths: ["/social-media-marketing-aligarh", "/website-development-company-aligarh", "/pricing"],
  },

  /* ───────────────────────── 5. AI AUTOMATION ───────────────────────── */
  "/ai-automation-agency-aligarh": {
    path: "/ai-automation-agency-aligarh",
    serviceName: "AI & WhatsApp Automation",
    metaTitle: "AI & WhatsApp Automation in Aligarh | The BrandsWay",
    metaDescription:
      "Auto-reply to every lead on WhatsApp, 24/7. Lead capture, follow-ups and booking, set up in days.",
    eyebrow: "AI Automation · WhatsApp Bots & Lead Capture",
    h1: "AI & WhatsApp automation that replies to every lead, day or night",
    subheading:
      "Instant replies, lead capture and follow-ups on WhatsApp and Instagram, so enquiries that arrive at 11 PM or on a busy Sunday still get answered in seconds.",
    problem: {
      title: "Leads go cold while you're busy",
      paragraphs: [
        "A parent messages your coaching institute at night asking about fees. A customer DMs your shop on Instagram during the rush. By the time someone replies the next afternoon, many of them have already contacted someone else. Every business owner knows the feeling of finding unanswered messages that were real customers.",
        "Automation doesn't replace your team; it covers the gaps. A well-designed WhatsApp assistant answers the common questions instantly, collects the details you need, and hands the conversation to a person when it matters, with everything already written down.",
      ],
    },
    whatWeDo: {
      title: "What we set up",
      intro: "Practical automations for local businesses, built on the official WhatsApp Business tools and the apps you already use.",
      items: [
        { title: "WhatsApp auto-replies", body: "Instant answers to common questions about fees, timings, location, menu and prices, in English or Hindi." },
        { title: "Lead capture", body: "The assistant collects name, phone, interest and preferred time, then saves it to a sheet or sends it to your team." },
        { title: "Follow-up messages", body: "Polite reminders for people who enquired but didn't book, so fewer leads slip away." },
        { title: "Bookings & appointments", body: "Let customers pick a slot for a demo class, consultation or table, with confirmations and reminders." },
        { title: "Instagram DM replies", body: "Automatic replies to common DMs and comment keywords, pointing people to WhatsApp or a form." },
        { title: "Connected to your ads", body: "Leads from Meta and Google ads flow straight into the same system, so nothing is missed." },
      ],
    },
    deliverables: {
      title: "What you get",
      items: [
        "A mapped-out conversation flow written for your business",
        "WhatsApp Business set-up with quick replies and catalogue",
        "Automated lead capture into a shared sheet",
        "Follow-up and reminder messages",
        "Hand-over to a team member whenever needed",
        "Training for your staff and a month of fine-tuning",
      ],
    },
    process: {
      title: "How we work",
      steps: [
        { title: "Map", body: "We list the questions your customers ask most and how you want leads handled." },
        { title: "Build", body: "We set up the flows, replies and lead sheet, usually within a few days." },
        { title: "Test", body: "You and your team try it out before it goes live to customers." },
        { title: "Improve", body: "We review real conversations in the first weeks and refine the replies." },
      ],
    },
    pricing: { from: "₹20,000", note: "Included from the Growth plan. A one-time set-up on its own is quoted after a short call." },
    caseStudyClient: null,
    faqs: [
      { question: "Will customers know they're talking to a bot?", answer: "We recommend being open about it, for example \"Hi, I'm the BrandsWay assistant\", and always offering a way to reach a real person." },
      { question: "Do I need the WhatsApp Business API?", answer: "Not always. Simple auto-replies work in the free WhatsApp Business app. For full automation and integrations we use the official WhatsApp Business Platform, and Meta may charge small per-conversation fees." },
      { question: "Can it reply in Hindi?", answer: "Yes. Replies can be in English, Hindi or both." },
      { question: "What happens to the leads?", answer: "They're saved to a Google Sheet or your CRM and can be sent to your team on WhatsApp the moment they arrive." },
      { question: "How long does set-up take?", answer: "A basic auto-reply and lead capture flow can be live within a few days. More complex bookings and integrations take one to two weeks." },
      { question: "Is my customers' data safe?", answer: "We use official tools from Meta and Google, keep data only in accounts you own, and never share it." },
    ],
    relatedPaths: ["/performance-marketing-agency-aligarh", "/social-media-marketing-aligarh", "/pricing"],
  },

  /* ───────────────────────── ADD-ON: WEBSITES ───────────────────────── */
  "/website-development-company-aligarh": {
    path: "/website-development-company-aligarh",
    serviceName: "Website Development",
    metaTitle: "Website Development Company in Aligarh | BrandsWay",
    metaDescription:
      "Fast, mobile-friendly websites for Aligarh schools, coaching institutes, clinics and shops, built to bring calls and WhatsApp enquiries.",
    eyebrow: "Projects & Add-ons · Website Development",
    h1: "Website development in Aligarh: fast, clear sites that bring enquiries",
    subheading:
      "Mobile-friendly websites that explain what you offer in seconds and make it easy to call, WhatsApp or visit, built to rank on Google from day one.",
    problem: {
      title: "Your website is often the first impression",
      paragraphs: [
        "When someone hears about your business, they look you up. A slow, outdated website that doesn't work well on a phone makes a good business look careless. A clear, fast one answers their questions and nudges them to get in touch.",
        "You don't need a complicated site. You need the right pages, real photos, clear information and obvious ways to contact you, plus the technical basics that help Google show it to people searching in Aligarh.",
      ],
    },
    whatWeDo: {
      title: "What we build",
      intro: "We've built websites for schools, coaching institutes, tailors, jewellery brands and more.",
      items: [
        { title: "Business websites", body: "Clear pages for your services, about, gallery and contact, with WhatsApp and call buttons everywhere." },
        { title: "School & coaching sites", body: "Courses, results, faculty, admissions forms and notices that parents and students can find quickly." },
        { title: "E-commerce", body: "Online stores with product pages, payments and order management for retail and fashion brands." },
        { title: "Landing pages", body: "Single pages for ad campaigns and admissions drives, designed to turn visitors into enquiries." },
        { title: "SEO-ready builds", body: "Fast loading, correct page titles and structure, and Google Business Profile linked from the start." },
        { title: "Care & updates", body: "Optional monthly support for updates, backups and small changes." },
      ],
    },
    deliverables: {
      title: "What you get",
      items: [
        "Mobile-friendly design in your brand style",
        "Contact forms, WhatsApp and call buttons",
        "Basic on-page SEO and Google Search Console set-up",
        "Training so you can make simple updates",
        "Domain, hosting and email guidance",
      ],
    },
    process: {
      title: "How we work",
      steps: [
        { title: "Plan", body: "We agree the pages, content and features you need." },
        { title: "Design", body: "You see and approve the design before we build." },
        { title: "Build", body: "We develop, add content and test on phones and computers." },
        { title: "Launch", body: "We go live, connect Google tools and show you how to update it." },
      ],
    },
    pricing: { from: null, note: "Websites are quoted per project after a short call about the pages and features you need." },
    caseStudyClient: null,
    showcaseClients: ["velisqa", "mehdi-hasan-tailors", "islamic-mission-school", "yasir-ali-classes"],
    faqs: [
      { question: "How long does a website take?", answer: "A simple business website usually takes two to four weeks once we have your content. E-commerce and larger sites take longer." },
      { question: "Will I be able to update it myself?", answer: "Yes. We show you how to change text, photos and notices, and we're available if you need help." },
      { question: "Do you redesign existing websites?", answer: "Yes. We keep what's working, including your Google rankings, and improve the rest." },
      { question: "Will it work well on phones?", answer: "Yes. Most of your visitors will be on a phone, so we design for mobile first." },
      { question: "Do you provide hosting and domain?", answer: "We can set them up in your name or work with your existing provider. You always own your domain." },
    ],
    relatedPaths: ["/seo-company-aligarh", "/branding-agency-aligarh", "/contact-us"],
  },

  /* ───────────────────────── HUB: DIGITAL MARKETING ───────────────────────── */
  "/digital-marketing-agency-aligarh": {
    path: "/digital-marketing-agency-aligarh",
    serviceName: "Digital Marketing",
    metaTitle: "Digital Marketing Agency in Aligarh | The BrandsWay",
    metaDescription:
      "Looking for the best marketing agency in Aligarh? Social media, SEO, ads, branding and websites from one local team. Plans from ₹8,000/month.",
    eyebrow: "Marketing agency in Aligarh",
    h1: "The digital marketing agency in Aligarh for brands that want to grow",
    subheading:
      "Social media, SEO, ads, branding, automation and websites, run by one team on Lal Diggi Road. Trusted by 120+ brands, with one plan and one simple monthly report.",
    problem: {
      title: "Too many people, too little joined up",
      paragraphs: [
        "Many businesses end up with a designer for posters, a freelancer for Instagram, a nephew who boosts posts and someone else who made the website years ago. Nobody sees the whole picture, nobody is responsible for results, and the owner spends hours coordinating.",
        "We bring it together. Your reels, ads, Google profile, website and WhatsApp replies are planned as one system with one goal: more of the right customers contacting you.",
      ],
    },
    whatWeDo: {
      title: "Our digital marketing services in Aligarh",
      intro: "Pick one, or combine them in a monthly plan.",
      items: [
        { title: "Social Media Marketing", body: "Reels, posts, shoots and page management for Instagram and Facebook.", to: "/social-media-marketing-aligarh" },
        { title: "SEO & Local SEO", body: "Google Business Profile, reviews and website SEO to get found on Google and Maps.", to: "/seo-company-aligarh" },
        { title: "Performance Marketing", body: "Meta and Google ad campaigns with clear cost-per-lead reporting.", to: "/performance-marketing-agency-aligarh" },
        { title: "Branding & Design", body: "Logo, identity, print and social templates that make you look premium.", to: "/branding-agency-aligarh" },
        { title: "AI & WhatsApp Automation", body: "Instant replies, lead capture and follow-ups, 24/7.", to: "/ai-automation-agency-aligarh" },
        { title: "Website Development", body: "Fast, mobile-friendly websites, as a project or add-on.", to: "/website-development-company-aligarh" },
      ],
    },
    extraSections: [
      {
        title: "How to choose the best marketing agency in Aligarh",
        paragraphs: [
          "The best agency for you is the one that can show its work, tell you its price and explain its results in plain words. Before you sign with anyone, us included, ask these five questions.",
        ],
        points: [
          { title: "Can I see real work?", body: "Ask for reels, websites and creatives made for actual clients, then look at whether those pages are still active.", to: "/portfolio", linkText: "See our work" },
          { title: "What does it cost, in writing?", body: "You should know the monthly fee, what's included and what's extra before you start. Ad spend should be listed separately.", to: "/pricing", linkText: "See our prices" },
          { title: "Who owns the accounts?", body: "Your Instagram, ad account, Google profile and domain should stay in your name, so you keep everything if you leave." },
          { title: "What will the report show?", body: "Likes are not enough. Ask for calls, WhatsApp enquiries, direction requests and cost per lead." },
          { title: "Do they promise first place on Google?", body: "Walk away if they do. Nobody controls Google's rankings, and guaranteed positions are a warning sign." },
        ],
      },
      {
        title: "Why a local team makes a difference",
        paragraphs: [
          "We're based at Grand Bazaar on Lal Diggi Road, so you can walk in, sit with the people doing the work and plan a shoot at your shop, school or clinic. We know how people here search, what they ask on WhatsApp and which months matter for admissions, festivals and weddings.",
          "That helps with the small choices: the language your captions use, the areas your ads are shown in, and the searches your Google profile is set up for.",
        ],
      },
      {
        title: "How much does digital marketing cost in Aligarh?",
        paragraphs: [
          "Our monthly plans are Lite at ₹8,000, Starter at ₹12,000, Growth at ₹20,000 and Premium at ₹35,000. Growth is the one most clients choose, because it covers content, ads and local SEO together. Websites and logos are quoted per project.",
          "Your ad budget is separate and paid directly to Meta or Google from your own account, so you always see exactly where it went.",
        ],
      },
    ],
    deliverables: {
      title: "Every plan includes",
      items: [
        "A content calendar shared in advance",
        "Your approval before anything goes live",
        "A plain-language monthly report",
        "WhatsApp support during working hours",
        "Ad spend paid directly by you, with no hidden mark-up",
      ],
    },
    process: {
      title: "The 90-day growth journey",
      steps: [
        { title: "Month 1: Build", body: "Profiles, tracking, content and campaigns set up properly." },
        { title: "Month 2: Learn", body: "We see what your customers respond to and adjust." },
        { title: "Month 3: Grow", body: "More budget and effort behind what's working." },
        { title: "Every month", body: "A simple report and a call to plan the next month." },
      ],
    },
    pricing: { from: "₹8,000", note: "Four monthly plans: Lite, Starter, Growth and Premium." },
    caseStudyClient: null,
    faqs: [
      { question: "Which is the best marketing agency in Aligarh?", answer: "It depends on what you need, so compare on real work, clear prices, account ownership and reporting. The BrandsWay is trusted by 120+ brands, publishes its prices, shows its work and is based on Lal Diggi Road. Ask for our free audit and judge us on that." },
      { question: "Which service should I start with?", answer: "It depends on where your customers find you. For most local businesses we suggest starting with social media and Google Business Profile, then adding ads once the basics look good. The free check-up will tell you." },
      { question: "Where is your office in Aligarh?", answer: "Grand Bazaar, 1st Floor, Lal Diggi Road, Aligarh 202001. We're open Monday to Saturday, 10 AM to 7 PM. Message us on WhatsApp before you visit so the right person is free." },
      { question: "Do you work with small businesses?", answer: "Yes. We work with schools, coaching institutes, restaurants, clinics, shops and growing brands of every size." },
      { question: "Is there a long contract?", answer: "We recommend giving any plan at least three months, because the first month is mostly set-up. We'll agree the term with you before we start." },
      { question: "What do you need from me?", answer: "A short kick-off call, access to your pages and ad accounts, quick approvals, and any offers or news you want to share." },
      { question: "How do I know it's working?", answer: "You get a plain monthly report showing reach, enquiries and, for ads, cost per lead, plus a call to discuss it." },
    ],
    relatedPaths: ["/social-media-marketing-aligarh", "/seo-company-aligarh", "/performance-marketing-agency-aligarh", INDIA_PAGE_PATH, "/pricing"],
  },

  /* ───────────────────────── COUNTRY PAGE: INDIA ───────────────────────── */
  [INDIA_PAGE_PATH]: {
    path: INDIA_PAGE_PATH,
    place: "India",
    serviceName: "Digital Marketing",
    metaTitle: "Digital Marketing Agency in India | The BrandsWay",
    metaDescription:
      "Compare before you hire the best digital marketing agency in India: clear prices from ₹8,000/month, real work and one team for social, SEO and ads.",
    eyebrow: "Digital marketing agency in India",
    h1: "A digital marketing agency in India with clear prices and real work",
    subheading:
      "Social media, SEO, ads, branding, automation and websites for brands across India. Trusted by 120+ brands, planned and reported over WhatsApp and video calls.",
    problem: {
      title: "Big-agency fees or a freelancer who disappears?",
      paragraphs: [
        "Most growing brands in India get stuck between two options. Large agencies often quote retainers built for much bigger companies. Freelancers cost less, but one person can't shoot, design, write, run ads and fix your website, and work stops when they get busy.",
        "We sit in between: a full team and a fixed monthly price you can see before you call.",
      ],
    },
    whatWeDo: {
      title: "Digital marketing services for brands across India",
      intro: "Start with one service, or let us run them together in a monthly plan.",
      items: [
        { title: "Social Media Marketing", body: "Reels, posts and page management planned around what your buyers care about.", to: "/services/social-media-marketing" },
        { title: "SEO", body: "Technical fixes, content and Google Business Profile work, for one city or many.", to: "/services/seo" },
        { title: "Performance Marketing", body: "Meta and Google ads measured on cost per lead and sales, not clicks.", to: "/services/performance-marketing" },
        { title: "Branding & Design", body: "Logo, identity, packaging and templates that stay consistent everywhere.", to: "/services/branding" },
        { title: "AI & WhatsApp Automation", body: "Instant replies, lead capture and follow-ups at any hour.", to: "/services/ai-automation" },
        { title: "Website Development", body: "Fast, mobile-first websites that Google can read and customers can use.", to: "/services/website-development" },
      ],
    },
    extraSections: [
      {
        title: "How to compare the best digital marketing agencies in India",
        paragraphs: [
          "Most \"top agency\" lists are adverts or directories, so use them to build a shortlist and then check each name yourself. These are the things worth comparing.",
        ],
        points: [
          { title: "Price you can see", body: "If an agency won't give a range before a sales call, expect the quote to depend on how big you look.", to: "/pricing", linkText: "See our prices" },
          { title: "Work in your kind of business", body: "Look for live pages and websites, not only logos on a slide.", to: "/portfolio", linkText: "See our work" },
          { title: "Who does the work", body: "Ask to meet the people who'll write, design and run the ads, and whether any of it is outsourced." },
          { title: "Ownership", body: "Ad accounts, pages, domain and design files should belong to you from the first day." },
          { title: "Honest reporting", body: "A useful report shows leads, cost per lead and what will change next month." },
        ],
      },
      {
        title: "Working with us from another city",
        paragraphs: [
          "Our studio is in Aligarh, Uttar Pradesh, and the work runs remotely. You approve the content calendar on WhatsApp, and we review the numbers together on a video call each month.",
          "For video, we either plan a shoot at your location or send a simple shot list your team can film on a phone, and then we edit it. Shoot travel is agreed with you in advance.",
        ],
      },
      {
        title: "How much does a digital marketing agency cost in India?",
        paragraphs: [
          "Prices vary a lot with the size of the agency and the scope of work. Ours are fixed and public: Lite at ₹8,000, Starter at ₹12,000, Growth at ₹20,000 and Premium at ₹35,000 a month. Ad spend is separate and paid directly by you to Meta or Google.",
        ],
      },
    ],
    deliverables: {
      title: "Every plan includes",
      items: [
        "A content calendar shared in advance",
        "Your approval before anything goes live",
        "A plain-language monthly report",
        "WhatsApp support during working hours",
        "Ad spend paid directly by you, with no hidden mark-up",
      ],
    },
    process: {
      title: "How we start",
      steps: [
        { title: "Free audit", body: "Send us your Instagram or website. We tell you what's working and what we'd fix first." },
        { title: "Plan", body: "A short call, one plan with a fixed price, and clear goals for 90 days." },
        { title: "Launch", body: "Accounts, tracking, content and campaigns set up in the first month." },
        { title: "Improve", body: "We put more behind what works and review it with you every month." },
      ],
    },
    pricing: { from: "₹8,000", note: "The same four monthly plans for every city: Lite, Starter, Growth and Premium." },
    caseStudyClient: null,
    faqs: [
      { question: "Which is the best digital marketing agency in India?", answer: "There's no single best agency for every brand. A national retailer and a growing local brand need different teams. Compare price, real work, account ownership and reporting. The BrandsWay suits brands that want a full team at a clear monthly price." },
      { question: "Do you work with brands outside Aligarh?", answer: "Yes. We work with brands wherever they are. Planning, approvals and reports run over WhatsApp and video calls." },
      { question: "Do you work with startups and small businesses?", answer: "Yes. Plans start at ₹8,000 a month, and you can move up or down between plans from the next month." },
      { question: "Can you run ads in several cities?", answer: "Yes. We can target one area, several cities or the whole country, and report the cost per lead for each so you know where to spend more." },
      { question: "How soon will I see results?", answer: "Ads can bring enquiries within the first few weeks. Content and SEO build more slowly, usually over three to six months." },
    ],
    relatedPaths: ["/services", "/pricing", "/portfolio", "/digital-marketing-agency-aligarh"],
  },
};
