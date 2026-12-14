// ============================================================
//  Default content — Supabase లో data లేకపోతే ఇవి కనిపిస్తాయి.
//  Admin panel లో మార్చినవి Supabase లో save అయి, వీటిని replace చేస్తాయి.
// ============================================================
window.DEFAULT_CONTENT = {
  brand_name: "Shivaajyothi.Ai",
  role: "Digital Marketer",
  entry_words: "Create,Brand,Promote,Grow",
  logo_url: "assets/logo.svg",
  photo_url: "assets/shivaajyothi-photo.jpg",
  // Real photos (optional) — Admin → Photos లో upload చేస్తే animation బదులు ఇవి వస్తాయి
  // Women photos (Gemini లో తయారు చేసినవి) — Admin → Photos లో మార్చుకోవచ్చు
  welcome_img_left: "assets/welcome-left.png",
  welcome_img_right: "assets/welcome-right.png",
  women_img_1: "assets/women-saree.jpg",
  women_img_2: "assets/women-tailoring.jpg",
  women_img_3: "assets/women-homefoods.jpg",
  women_img_4: "assets/women-mehendi.jpg",

  hero_badge: "Digital Marketer · Hanamkonda",
  hero_title: "Small Business Women కి Digital Growth",
  hero_subtitle: "మీ business ని online లో Create, Brand, Promote & Grow చేయడానికి AI + Digital Marketing support — simple గా, step-by-step గా.",
  hero_button: "Free Consultation – WhatsApp",

  women_title: "Small Business Women కోసం 💪",
  women_subtitle: "Saree shop, tailoring, home foods, beauty parlour — మీ business ఏదైనా, online లో grow చేద్దాం.",
  women_items: JSON.stringify([
    { title: "Saree & Boutique", desc: "మీ collections ని reels & posters తో online లో అందంగా show చేయండి.", points: "✨ కొత్త collection reels & photo posts\n🎉 Festival / offer posters\n📱 Instagram & Facebook page marketing\n🏷️ Boutique logo & brand labels" },
    { title: "Tailoring & Designer", desc: "మీ designs కి brand look — regular customers పెరుగుతారు.", points: "✂️ మీ designs చూపించే reels\n🎨 Tailoring shop logo & branding\n💍 Wedding season offer posters\n📅 Monthly content plan" },
    { title: "Home Foods & Pickles", desc: "ఇంటి రుచిని WhatsApp orders గా మార్చే content.", points: "🫙 Pickle jar labels & product posters\n📲 WhatsApp status & order posts\n🏷️ Brand name & logo\n🎵 AI music తో short reels" },
    { title: "Beauty & Mehendi", desc: "Bookings పెంచే offer posters & Instagram content.", points: "💄 Bridal & mehendi package posters\n🎬 Work showcase reels\n📈 Instagram page growth\n💌 Booking offers & digital invitations" }
  ]),

  about_title: "నమస్తే, నేను Shivaajyothi 🌸",
  about_text: "I am a Digital Marketer from Hanamkonda. Small business women తమ business ని online లో grow చేసుకోవడానికి సహాయం చేయడమే నా లక్ష్యం. AI tools తో మీ brand కి professional look, సరైన content, ఎక్కువ customers reach అయ్యేలా support ఇస్తాను.",

  services_title: "My Services",
  services_subtitle: "మీ business కి కావాల్సిన digital support అంతా ఒకే చోట",
  services: JSON.stringify([
    { icon: "✍️", title: "AI Content Creation", desc: "Instagram, Facebook, YouTube కోసం engaging posts, captions & reels scripts.", points: "Post captions & reels scripts\nHashtags & SEO keywords\nTelugu + English content\nమీ business కి తగ్గ ideas" },
    { icon: "🎨", title: "Logo & Branding", desc: "మీ business కి గుర్తుండిపోయే logo, colors & brand identity.", points: "Logo design\nBrand colors & fonts\nVisiting card / product labels\nSocial media profile look" },
    { icon: "💌", title: "Digital Invitations", desc: "Functions, launches, offers కోసం beautiful digital invitations.", points: "Shop opening / launch invitations\nFunction & event invitations\nWhatsApp లో పంపడానికి ready image / video" },
    { icon: "📱", title: "Social Media Marketing", desc: "Right audience కి reach అయ్యి, followers ని customers గా మార్చే plan.", points: "Page setup & bio\nRegular posting plan\nAudience growth & engagement\nEnquiries పెరిగేలా CTA posts" },
    { icon: "🎵", title: "AI Music Creation", desc: "మీ brand ads & reels కోసం custom AI music / jingles.", points: "Brand jingle\nReels background music\nAds కోసం custom music" },
    { icon: "🖼️", title: "Promotional Posters", desc: "Offers, new arrivals, festivals కోసం eye-catching posters.", points: "Offer & discount posters\nFestival greeting posts\nNew arrival posters" },
    { icon: "📊", title: "Business Content Strategy", desc: "ఏ content, ఎప్పుడు, ఎలా post చేయాలో clear monthly plan.", points: "Monthly content calendar\nఏమి, ఎప్పుడు post చేయాలో plan\nGrowth review & improvements" }
  ]),
  price_label: "Contact for Price",

  why_title: "Business Women కి ఎందుకు ఉపయోగపడుతుంది?",
  why_items: JSON.stringify([
    { icon: "🗣️", title: "Telugu + English Support", desc: "Technical words లేకుండా, మీకు అర్థమయ్యే భాషలో." },
    { icon: "🤖", title: "AI Powered Creativity", desc: "Latest AI tools తో fast & professional designs." },
    { icon: "🪜", title: "Step-by-Step Growth", desc: "చిన్న business నుండి strong brand వరకు clear roadmap." },
    { icon: "🤝", title: "Women-Friendly Approach", desc: "Home business, boutique, food, beauty — మీ business కి తగ్గట్టు." }
  ]),

  journey_title: "Create • Brand • Promote • Grow",
  journey_items: JSON.stringify([
    { title: "Create", desc: "మీ business కి కావాల్సిన content & designs తయారు చేస్తాం." },
    { title: "Brand", desc: "Logo, colors, style తో professional identity." },
    { title: "Promote", desc: "Social media లో సరైన audience కి reach." },
    { title: "Grow", desc: "Enquiries, customers, sales పెరిగేలా follow-up." }
  ]),

  consult_title: "Free Consultation ఎలా తీసుకోవాలి?",
  consult_subtitle: "4 simple steps — మీ business కి సరిపోయే growth plan",
  consult_items: JSON.stringify([
    { icon: "💬", title: "WhatsApp లో Hi చెప్పండి", desc: "కింద ఉన్న WhatsApp button నొక్కి 'Free Consultation' అని message పెట్టండి." },
    { icon: "📝", title: "మీ Business details", desc: "మీ business ఏమిటి, ఇప్పుడు ఎక్కడ ఉన్నారు, ఏమి కావాలో చెప్పండి." },
    { icon: "📞", title: "Call / Meeting time fix", desc: "మీకు అనుకూలమైన సమయంలో call లో మాట్లాడదాం." },
    { icon: "🚀", title: "Growth Plan పొందండి", desc: "మీ business కి సరిపోయే step-by-step digital plan & service suggestion." }
  ]),

  offer_enabled: "yes",
  offer_title: "🎁 Spin & Win!",
  offer_subtitle: "మొదటి 5 మందికి మాత్రమే Free Offer — wheel తిప్పి మీ gift గెలుచుకోండి!",
  offer_slots_left: "5",
  offer_prizes: JSON.stringify([
    { title: "Free Poster Design", desc: "" },
    { title: "Free Consultation", desc: "" },
    { title: "Free Instagram Bio Makeover", desc: "" },
    { title: "10% OFF", desc: "" },
    { title: "Free Festival Greeting Post", desc: "" },
    { title: "Free Content Ideas (5)", desc: "" }
  ]),

  cta_title: "మీ business ని next level కి తీసుకెళ్దామా?",
  cta_text: "ఒక్క message చాలు — మీ business కి సరిపోయే plan చెప్తాను.",

  contact_title: "Contact Me",
  location: "Hanamkonda, Telangana",
  whatsapp: "",          // Admin panel లో add చేయండి (ఉదా: 919876543210)
  email: "",
  instagram: "https://instagram.com/shivaajyothi",
  youtube: "https://youtube.com/@jyothi_brand",
  facebook: "",
  footer_text: "Empowering Small Business Women · AI + Digital Marketing Made Simple"
};

// ---------- Supabase helper ----------
window.getSupabase = function () {
  const cfg = window.SITE_CONFIG || {};
  if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || !window.supabase) return null;
  if (!window.__sb) window.__sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  return window.__sb;
};

window.loadContent = async function () {
  const content = Object.assign({}, window.DEFAULT_CONTENT);
  const sb = window.getSupabase();
  if (sb) {
    try {
      const { data, error } = await sb.from("site_content").select("key,value");
      if (!error && data) data.forEach(r => { if (r.value !== null && (r.value !== "" || /^(welcome_img|women_img|whatsapp|email|facebook)/.test(r.key))) content[r.key] = r.value; });
    } catch (e) { console.warn("Supabase load failed, using defaults", e); }
  }
  return content;
};

window.parseList = function (v) {
  try { const a = JSON.parse(v); return Array.isArray(a) ? a : []; } catch (e) { return []; }
};
