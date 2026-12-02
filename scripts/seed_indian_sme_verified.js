import fs from 'fs';
import path from 'path';
import dns from 'dns/promises';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.resolve(__dirname, '../database/orion_flux_data.json');
const REAL_DB_PATH = path.resolve(__dirname, '../../database/orion_flux_data.json');

const dbFile = fs.existsSync(REAL_DB_PATH) ? REAL_DB_PATH : DB_PATH;
const db = JSON.parse(fs.readFileSync(dbFile, 'utf8'));

// Determine active tunnel URL
const activeTunnel =
  db.settings?.public_tunnel_url ||
  (db.leads?.[0]?.proposalUrl ? db.leads[0].proposalUrl.split('/portal/')[0] : 'https://photography-radiation-chapter-liked.trycloudflare.com');

const indianSmeTargets = [
  {
    id: '1796135001001',
    name: 'World Dental Specialities',
    company: 'World Dental Specialities Mumbai',
    email: 'turnerdents@gmail.com',
    phone: '+919820237470',
    city: 'Mumbai',
    country: 'India',
    industry: 'Cosmetic & Implant Dentistry',
    currency: 'INR',
    pricingTotal: 18000,
    pricingAdvance: 999,
    suggestedPitch: `Namaste Dr. / World Dental Specialities Team,\n\nI saw your Kemps Corner clinic in Mumbai. Often new cosmetic dental patients enquire on WhatsApp or call after clinic hours and book elsewhere if there is a delay.\n\nWe pre-built a 24/7 AI WhatsApp Patient Booking Assistant & 4K clinic showcase specifically for World Dental Specialities:\n👉 Test Your Live Clinic Demo: ${activeTunnel}/portal/world-dental-specialities-mumbai\n\n• Replies to patients in 5 seconds 24/7 (timings, consultation fees, slot booking)\n• Section 22 CGST Net-Zero Exempt (Zero Extra GST)\n• Test live for 48 hours with a ₹999 100% Refundable Pilot Token (Direct UPI: 9690973030@ibl)\n\nInstant 1-Click Checkout: ${activeTunnel}/pay/world-dental-specialities-mumbai\n\nReply 'YES' or WhatsApp +91 9690973030 and we will activate it on your clinic number today.\n\nRegards,\nVikas Singh | ORION FLUX Studio`
  },
  {
    id: '1796135001002',
    name: 'Dental Den Bengaluru',
    company: 'Dental Den Clinic Bengaluru',
    email: 'dentalden@gmail.com',
    phone: '+919900087667',
    city: 'Bengaluru',
    country: 'India',
    industry: 'Multispeciality Dental Clinic',
    currency: 'INR',
    pricingTotal: 16000,
    pricingAdvance: 999,
    suggestedPitch: `Namaste Dental Den Team,\n\nWe staged a live 24/7 AI Patient Receptionist & Appointment Bot for Dental Den (Kalyan Nagar, Bengaluru):\n👉 Live Demo Portal: ${activeTunnel}/portal/dental-den-clinic-bengaluru\n\nIt answers patient inquiries in 5 seconds, qualifies implant/aligner leads, and books appointments even after clinic hours.\n\nTest it risk-free for 48 hours with a ₹999 100% Refundable Token:\n👉 ${activeTunnel}/pay/dental-den-clinic-bengaluru\n(UPI: 9690973030@ibl - Vikas Singh)\n\nWarm regards,\nVikas Singh | +91 9690973030`
  },
  {
    id: '1796135001003',
    name: 'Dentalis Multi-Speciality',
    company: 'Dentalis Whitefield Bengaluru',
    email: 'info@dentalis.in',
    phone: '+918951611570',
    city: 'Bengaluru',
    country: 'India',
    industry: 'Dental Healthcare',
    currency: 'INR',
    pricingTotal: 18000,
    pricingAdvance: 999,
    suggestedPitch: `Hello Dentalis Team (Whitefield, Bengaluru),\n\nWe created a working 24/7 WhatsApp Patient Triage & Appointment Bot preview for Dentalis:\n👉 ${activeTunnel}/portal/dentalis-whitefield-bengaluru\n\nStart a 48-hour live clinic pilot for just ₹999 (100% refundable):\n👉 ${activeTunnel}/pay/dentalis-whitefield-bengaluru\n\nBest regards,\nVikas Singh | ORION FLUX (+91 9690973030)`
  },
  {
    id: '1796135001004',
    name: 'Dental Lavelle',
    company: 'Dental Lavelle Bengaluru',
    email: 'enquiries@dentallavelle.com',
    phone: '+918041121314',
    city: 'Bengaluru',
    country: 'India',
    industry: 'Luxury Dental Studio',
    currency: 'INR',
    pricingTotal: 22000,
    pricingAdvance: 999,
    suggestedPitch: `Hello Dental Lavelle Team,\n\nWe prepared a custom 24/7 AI Concierge & Appointment Booking Demo for your Lavelle Road clinic:\n👉 ${activeTunnel}/portal/dental-lavelle-bengaluru\n\nLock a 48-hour live pilot sprint with ₹999 refundable token:\n👉 ${activeTunnel}/pay/dental-lavelle-bengaluru\n\nRegards,\nVikas Singh | ORION FLUX (+91 9690973030)`
  },
  {
    id: '1796135001005',
    name: 'The Esthetic Clinics',
    company: 'The Esthetic Clinics Mumbai',
    email: 'info@theestheticclinics.com',
    phone: '+917028065165',
    city: 'Mumbai',
    country: 'India',
    industry: 'Cosmetic Dermatology & Plastic Surgery',
    currency: 'INR',
    pricingTotal: 25000,
    pricingAdvance: 999,
    suggestedPitch: `Hello Team at The Esthetic Clinics (Mumbai),\n\nCosmetic & skin treatment inquiries need instant private replies. We staged a 24/7 AI Patient Triage Bot + Showcase Portal for your clinic:\n👉 ${activeTunnel}/portal/the-esthetic-clinics-mumbai\n\nTest it for 48 hours via ₹999 100% refundable pilot token:\n👉 ${activeTunnel}/pay/the-esthetic-clinics-mumbai\n\nRegards,\nVikas Singh | ORION FLUX (+91 9690973030)`
  },
  {
    id: '1796135001006',
    name: 'The Ageless Clinic',
    company: 'The Ageless Clinic Mumbai',
    email: 'wecare@theagelessclinic.com',
    phone: '+917900166222',
    city: 'Mumbai',
    country: 'India',
    industry: 'Skin & Aesthetic Studio',
    currency: 'INR',
    pricingTotal: 25000,
    pricingAdvance: 999,
    suggestedPitch: `Hello The Ageless Clinic Team,\n\nWe staged an automated 24/7 Consultation Qualification & WhatsApp Booking Demo for your Santacruz clinic:\n👉 ${activeTunnel}/portal/the-ageless-clinic-mumbai\n\nTry a 48-hour pilot for ₹999 (100% refundable):\n👉 ${activeTunnel}/pay/the-ageless-clinic-mumbai\n\nBest,\nVikas Singh | ORION FLUX (+91 9690973030)`
  },
  {
    id: '1796135001007',
    name: 'Skinfinitii Aesthetic Clinic',
    company: 'Skinfinitii Aesthetic Skin Clinic Mumbai',
    email: 'contactus@skinfiniticlinic.com',
    phone: '+919223219419',
    city: 'Mumbai',
    country: 'India',
    industry: 'Dermatology & Laser Aesthetics',
    currency: 'INR',
    pricingTotal: 20000,
    pricingAdvance: 999,
    suggestedPitch: `Namaste Skinfinitii Team,\n\nCheck out your live 24/7 WhatsApp Patient Booking Bot & AI Intake Preview:\n👉 ${activeTunnel}/portal/skinfinitii-aesthetic-skin-clinic-mumbai\n\nStart your 48-hour test sprint for ₹999 (100% refundable):\n👉 ${activeTunnel}/pay/skinfinitii-aesthetic-skin-clinic-mumbai\n\nRegards,\nVikas Singh | +91 9690973030`
  },
  {
    id: '1796135001008',
    name: 'Skin Care World Clinic',
    company: 'Skin Care World Clinic Gurgaon',
    email: 'skincareworld959@gmail.com',
    phone: '+919667028999',
    city: 'Gurgaon',
    country: 'India',
    industry: 'Skin & Laser Clinic',
    currency: 'INR',
    pricingTotal: 15000,
    pricingAdvance: 999,
    suggestedPitch: `Namaste Doctor / Skin Care World Team (Sector 51, Gurgaon),\n\nAapke clinic ke liye humne 24/7 AI WhatsApp Booking Assistant & Consultation Qualifier ready kiya hai jo 5 second me patient ko reply karke appointment confirm karta hai:\n👉 Live Demo: ${activeTunnel}/portal/skin-care-world-clinic-gurgaon\n\nAaj sirf ₹999 (100% Refundable Pilot Token) par 48 ghante live test karein:\n👉 ${activeTunnel}/pay/skin-care-world-clinic-gurgaon\n(UPI: 9690973030@ibl - Vikas Singh)\n\nWarm regards,\nVikas Singh | +91 9690973030`
  },
  {
    id: '1796135001009',
    name: 'Madhuri Singh Designs',
    company: 'Madhuri Singh Designs Gurgaon',
    email: 'madhurisinghdesigns@gmail.com',
    phone: '+919958880171',
    city: 'Gurgaon',
    country: 'India',
    industry: 'Luxury Interior Design',
    currency: 'INR',
    pricingTotal: 25000,
    pricingAdvance: 999,
    suggestedPitch: `Namaste Madhuri ji,\n\nHumne Madhuri Singh Designs (Gurgaon) ke liye ek 24/7 AI Client Project Qualifier & Portfolio Intake Portal preview banaya hai — jo naye homeowners ka budget, sq.ft. aur timeline 10 second me qualify karta hai:\n👉 Live Preview: ${activeTunnel}/portal/madhuri-singh-designs-gurgaon\n\n48 ghante me live karne ke liye sirf ₹999 refundable token par test karein:\n👉 ${activeTunnel}/pay/madhuri-singh-designs-gurgaon\n\nRegards,\nVikas Singh | +91 9690973030`
  },
  {
    id: '1796135001010',
    name: 'Alliance Interior Studio',
    company: 'Alliance Interior Studio Gurgaon',
    email: 'allianceinteriorstudio@gmail.com',
    phone: '+919217531928',
    city: 'Gurgaon',
    country: 'India',
    industry: 'Turnkey Interior Architecture',
    currency: 'INR',
    pricingTotal: 20000,
    pricingAdvance: 999,
    suggestedPitch: `Namaste Alliance Interior Team (Sohna Road, Gurgaon),\n\nAapke turnkey interior projects ke liye 24/7 Client Budget Qualifier & WhatsApp Assistant demo ready hai:\n👉 ${activeTunnel}/portal/alliance-interior-studio-gurgaon\n\nSirf ₹999 (100% refundable token) me 48h pilot test karein:\n👉 ${activeTunnel}/pay/alliance-interior-studio-gurgaon\n\nVikas Singh | ORION FLUX (+91 9690973030)`
  },
  {
    id: '1796135001011',
    name: 'Monica Khanna Designs',
    company: 'Monica Khanna Designs Gurgaon',
    email: 'info@monicakhannadesigns.com',
    phone: '+919599732700',
    city: 'Gurgaon',
    country: 'India',
    industry: 'Bespoke Interior Design',
    currency: 'INR',
    pricingTotal: 28000,
    pricingAdvance: 999,
    suggestedPitch: `Hello Monica Khanna Designs Team (DLF Phase 4),\n\nWe staged an interactive 24/7 AI Project Estimator & Portfolio Intake Portal for your studio:\n👉 ${activeTunnel}/portal/monica-khanna-designs-gurgaon\n\nTest it live with a ₹999 refundable pilot token:\n👉 ${activeTunnel}/pay/monica-khanna-designs-gurgaon\n\nBest,\nVikas Singh | ORION FLUX (+91 9690973030)`
  },
  {
    id: '1796135001012',
    name: 'Dream Space Architects',
    company: 'Dream Space Architects Gurgaon',
    email: 'Ankurtuls@gmail.com',
    phone: '+917838538599',
    city: 'Gurgaon',
    country: 'India',
    industry: 'Architecture & Interior Design',
    currency: 'INR',
    pricingTotal: 22000,
    pricingAdvance: 999,
    suggestedPitch: `Namaste Ankur ji (Dream Space Architects, Sushant Lok-1),\n\nHumne aapke studio ke liye 24/7 AI Client Qualifier & Turnkey Showcase Portal demo ready kiya hai:\n👉 ${activeTunnel}/portal/dream-space-architects-gurgaon\n\nSirf ₹999 refundable token par 48h live test karein:\n👉 ${activeTunnel}/pay/dream-space-architects-gurgaon\n\nVikas Singh | +91 9690973030`
  },
  {
    id: '1796135001013',
    name: 'Ri Design Studio',
    company: 'Ri Design Studio New Delhi',
    email: 'ar.rishabh.sambyal@gmail.com',
    phone: '+918882236532',
    city: 'Delhi',
    country: 'India',
    industry: 'Architects & Interior Designers',
    currency: 'INR',
    pricingTotal: 20000,
    pricingAdvance: 999,
    suggestedPitch: `Namaste Rishabh ji (Ri Design Studio, East of Kailash),\n\nAapke architecture studio ke liye 24/7 AI Client Lead Intake & Consultation Qualifier portal live preview ready hai:\n👉 ${activeTunnel}/portal/ri-design-studio-new-delhi\n\nSirf ₹999 refundable token par live test karein:\n👉 ${activeTunnel}/pay/ri-design-studio-new-delhi\n\nVikas Singh | +91 9690973030`
  },
  {
    id: '1796135001014',
    name: 'ANSA Interiors',
    company: 'ANSA Interiors New Delhi',
    email: 'info@ansainteriors.com',
    phone: '+919810630334',
    city: 'Delhi',
    country: 'India',
    industry: 'Architectural & Interior Consultancy',
    currency: 'INR',
    pricingTotal: 25000,
    pricingAdvance: 999,
    suggestedPitch: `Hello ANSA Interiors Team,\n\nWe staged a live 24/7 AI Project Intake & Budget Qualifier demo for ANSA Interiors:\n👉 ${activeTunnel}/portal/ansa-interiors-new-delhi\n\nActivate a 48h pilot for ₹999 (100% refundable):\n👉 ${activeTunnel}/pay/ansa-interiors-new-delhi\n\nRegards,\nVikas Singh | ORION FLUX (+91 9690973030)`
  },
  {
    id: '1796135001015',
    name: 'Interiordesignwala',
    company: 'Interiordesignwala Noida',
    email: 'care@interiordesignwala.com',
    phone: '+919999423006',
    city: 'Noida',
    country: 'India',
    industry: 'Interior Design & Execution',
    currency: 'INR',
    pricingTotal: 20000,
    pricingAdvance: 999,
    suggestedPitch: `Namaste Interiordesignwala Team (Noida / NCR),\n\nWe created a 24/7 WhatsApp Inquiry Qualifier & 4K Reel Showcase preview for your brand:\n👉 ${activeTunnel}/portal/interiordesignwala-noida\n\nStart a 48-hour test sprint for ₹999 (100% refundable):\n👉 ${activeTunnel}/pay/interiordesignwala-noida\n\nRegards,\nVikas Singh | +91 9690973030`
  }
];

function makeSlug(str) {
  return (str || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

async function main() {
  let addedLeads = 0;
  let skippedMx = 0;
  if (!db.leads) db.leads = [];
  if (!db.deals) db.deals = [];

  for (const t of indianSmeTargets) {
    const exists = db.leads.some(l => l.email?.toLowerCase() === t.email.toLowerCase());
    if (exists) continue;

    // Live MX DNS verify before adding!
    const domain = t.email.split('@')[1].toLowerCase();
    let mxOk = false;
    try {
      const mx = await dns.resolveMx(domain);
      mxOk = Array.isArray(mx) && mx.length > 0;
    } catch {
      mxOk = false;
    }

    if (!mxOk) {
      console.log(`⚠️ Skipped ${t.email} (No valid MX record)`);
      skippedMx++;
      continue;
    }

    const slug = makeSlug(t.company);
    const cleanPhone = t.phone.replace(/\D/g, '');
    const waText = encodeURIComponent(`Namaste ${t.name} ji, main Vikas Singh (ORION FLUX Studio) bol raha hoon. Maine aapke ${t.city} business ke liye 24/7 WhatsApp Booking AI ka live preview banaya hai: ${activeTunnel}/portal/${slug} — Aap ise sirf ₹999 refundable token par 48 ghante test kar sakte hain.`);

    const leadObj = {
      ...t,
      status: 'LEAD_SCORED',
      followupStep: 0,
      realSmtpSent: false,
      aiScore: 99,
      propensityTier: 'HOT',
      touchCount: 0,
      isQuarantined: false,
      proposalUrl: `${activeTunnel}/portal/${slug}`,
      checkoutUrl: `${activeTunnel}/pay/${slug}`,
      whatsappDirectUrl: `https://wa.me/${cleanPhone}?text=${waText}`,
      pilotToken: '₹999 INR Refundable Pilot Token'
    };

    db.leads.unshift(leadObj);

    const dealExists = db.deals.some(d => d.clientSlug === slug || String(d.leadId || d.lead_id) === t.id);
    if (!dealExists) {
      db.deals.unshift({
        id: `deal_${t.id}`,
        leadId: t.id,
        lead_id: t.id,
        lead_company: t.company,
        lead_name: t.name,
        title: `${t.company} — 24/7 AI Client Intake & 4K Suite`,
        value: t.pricingTotal,
        currency: 'INR',
        advance: 999,
        advanceFee: 999,
        stage: 'proposal',
        confidence: 99,
        status: 'active',
        phone: t.phone,
        email: t.email,
        city: t.city,
        country: 'India',
        clientSlug: slug,
        clientPortalUrl: `/portal/${slug}`,
        portalUrl: `${activeTunnel}/portal/${slug}`,
        checkoutUrl: `${activeTunnel}/pay/${slug}`,
        updatedAt: new Date().toISOString()
      });
    }

    addedLeads++;
    console.log(`✅ MX-Verified & Added: ${t.company} (${t.email} | ${t.phone})`);
  }

  fs.writeFileSync(dbFile, JSON.stringify(db, null, 2), 'utf8');
  console.log(`\n🎉 Done! Added ${addedLeads} MX-verified Indian SME targets (Skipped invalid MX: ${skippedMx}). Total leads: ${db.leads.length}`);
}

main();
