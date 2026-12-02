// ═══════════════════════════════════════════════════════════════════════════════
//  ORION FLUX RAPID PAYMENT ACCELERATOR & ZERO-FRICTION CLOSING ENGINE
//  Eliminates client hesitation, removes buyer risk, and compresses
//  deal sales cycle from 14 days to under 4 hours using:
//  1. Pre-Configured Asset Inspection (Unlock ready deliverables)
//  2. 24-Hour Slot Scarcity & Price-Lock Token (₹999 / $49)
//  3. Tri-Fold Statutory Guarantee (100% Money-Back + Sec 22 CGST)
//  4. 1-Click Instant Frictionless Rails (UPI GPay/PhonePe + PayPal/Cards)
// ═══════════════════════════════════════════════════════════════════════════════

import { getDB } from '../config/database.js';
import { getPublicBaseUrl } from './publicAccess.js';
import { buildUpiPayload } from './dynamicQRGenerator.js';
import { sendRealEmail } from './emailDispatcher.js';
import { sendMobileAlert } from './telegramMobileCockpit.js';

const PRIMARY_UPI = '9690973030@ibl';
const PAYPAL_EMAIL = 'payments@orionflux.agency';

/**
 * Generate Customized Rapid Payment Closing Dossier for any Deal
 */
export function getRapidPaymentDossier(dealId) {
  const db = getDB();
  const deals = db.data.deals || [];
  const deal = deals.find(d => String(d.id) === String(dealId)) || deals[0];

  if (!deal) {
    throw new Error('No active deal found for rapid closing.');
  }

  const isUSD = deal.currency === 'USD';
  const company = deal.lead_company || deal.lead_name || 'Client Enterprise';
  const slug = company.toLowerCase().replace(/[^a-z0-9]/g, '-');
  const portalUrl = `${getPublicBaseUrl()}/portal/${slug}`;
  const checkoutUrl = `${getPublicBaseUrl()}/pay/${slug}`;
  const totalAmount = deal.value || (isUSD ? 850 : 25000);
  const advanceAmount = deal.advance || (isUSD ? 425 : 12500);
  const tokenAmount = isUSD ? 49 : 999;
  const currencySymbol = isUSD ? '$' : '₹';

  // 1. Pre-filled 1-Click Payment Link
  const upiAdvanceLink = buildUpiPayload({
    amount: advanceAmount,
    clientName: company,
    note: '50% Milestone Advance'
  });

  const upiTokenLink = buildUpiPayload({
    amount: tokenAmount,
    clientName: company,
    note: 'Sprint Reservation Token'
  });

  // 2. High-Urgency Rapid Closing WhatsApp Message (Hinglish)
  const whatsappUrgencyPitchHinglish = `Namaste ${company} Team 🙏\n\n` +
    `Main Vikas Singh (Managing Principal, ORION FLUX Autonomous Studio) bol raha hoon.\n\n` +
    `Aapke business ke liye 24/7 AI Client Intake Assistant aur 4K Motion Video Asset pre-built aur live tested hai. Aap ise apne private portal par check kar sakte hain:\n` +
    `👉 Live Portal: ${portalUrl}\n\n` +
    `⚡ 24-HOUR VIP SLOT & PRICE LOCK:\n` +
    `Hamari engineering squad agle 48 ghante me live production deployment initiate kar sakti hai:\n` +
    `• Zero Risk: Sirf ${currencySymbol}${tokenAmount} ke 100% Refundable Token par apna 48-Hour sprint lock karein.\n` +
    `• Agar 48 ghante me system se 100% satisfied nahi hote, to 60 minute me no-questions-asked full refund.\n\n` +
    `👉 1-Click Instant UPI Link:\n${upiTokenLink}\n(UPI ID: ${PRIMARY_UPI} - Vikas Singh)\n\n` +
    `👉 Instant Checkout Page:\n${checkoutUrl}\n\n` +
    `Kya hum aaj hi aapka setup initiate karein?`;

  // 3. High-Ticket Global Escrow Pitch (English for USD clients)
  const escrowUrgencyPitchEnglish = `Hello ${company} Team,\n\n` +
    `Your autonomous business workflow engine and high-retention 4K deliverables are pre-configured and 4-Layer QA Certified.\n\n` +
    `Private Client Workspace: ${portalUrl}\n` +
    `Direct 1-Click Checkout: ${checkoutUrl}\n\n` +
    `To ensure zero risk on your side, we operate under neutral Escrow Buyer Protection:\n` +
    `1. Milestone 1 ($${advanceAmount} USD) remains locked in neutral trust until you test the live telephony / intake bot on your phone line.\n` +
    `2. Or lock your 48-Hour delivery sprint with a $49 USD 100% refundable pilot token via PayPal (${PAYPAL_EMAIL}) or Credit Card.\n` +
    `3. Net-Zero Tax (Section 22 CGST Exempt) — $0 extra surcharge.\n` +
    `4. 48-Hour SLA Guarantee with 100% Money-Back Warranty.\n\n` +
    `Shall we activate your development sprint today?\n\n` +
    `Best regards,\nVikas Singh | Managing Principal\nORION FLUX Autonomous OS\nPayPal: ${PAYPAL_EMAIL}`;

  // 4. Tri-Fold Guarantee Badge
  const guarantees = [
    { title: '48-Hour Turnkey SLA', desc: 'Working production system delivered within 48 hours or 100% refund.' },
    { title: 'Neutral Escrow / Buyer Trust', desc: 'Funds held in trust; released only after physical verification.' },
    { title: 'Statutory Section 22 CGST Net-Zero', desc: '100% All-inclusive pricing with zero extra tax surcharge.' }
  ];

  return {
    success: true,
    dealId,
    company,
    portalUrl,
    checkoutUrl,
    isUSD,
    financials: {
      totalAmount,
      advanceAmount,
      tokenAmount,
      currency: deal.currency || (isUSD ? 'USD' : 'INR'),
      currencySymbol,
      advanceFormatted: `${currencySymbol}${advanceAmount.toLocaleString()}`,
      tokenFormatted: `${currencySymbol}${tokenAmount.toLocaleString()}`
    },
    settlementRails: {
      primaryUpi: PRIMARY_UPI,
      paypalEmail: PAYPAL_EMAIL,
      upiAdvanceLink,
      upiTokenLink,
      paypalCheckoutUrl: `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=${encodeURIComponent(PAYPAL_EMAIL)}&amount=${isUSD ? tokenAmount : 49}&currency_code=USD&item_name=${encodeURIComponent('ORION FLUX Sprint - ' + company)}`,
      paypalMeUrl: `https://paypal.me/orionflux/${isUSD ? tokenAmount : 49}USD`
    },
    outreachCopy: {
      whatsappHinglish: whatsappUrgencyPitchHinglish,
      emailEnglish: escrowUrgencyPitchEnglish
    },
    guarantees
  };
}

/**
 * Get top ranked deals primed for rapid closing
 */
export function getTopRapidClosingCandidates() {
  const db = getDB();
  const deals = db.data.deals || [];
  return deals
    .filter(d => d.status !== 'won' && d.status !== 'lost')
    .slice(0, 5)
    .map(d => {
      const isUSD = d.currency === 'USD';
      const company = d.title || d.lead_company || d.lead_name || 'Client';
      const slug = (d.clientSlug || company).toLowerCase().replace(/[^a-z0-9]/g, '-');
      return {
        id: d.id,
        company,
        value: d.value,
        currency: d.currency || 'INR',
        tokenAmount: isUSD ? 49 : 999,
        stage: d.stage || 'proposal',
        confidence: d.confidence || 85,
        portalUrl: d.portalUrl || `${getPublicBaseUrl()}/portal/${slug}`,
        checkoutUrl: d.checkoutUrl || `${getPublicBaseUrl()}/pay/${slug}`
      };
    });
}

/**
 * Dispatch high-urgency 24-hour closing lock to client via email & mobile
 */
export async function dispatchUrgencyLockToClient(dealId) {
  const db = getDB();
  const dossier = getRapidPaymentDossier(dealId);
  const deals = db.data.deals || [];
  const deal = deals.find(d => String(d.id) === String(dealId)) || deals[0];
  
  const leads = db.data.leads || [];
  const lead = leads.find(l => String(l.id) === String(deal?.leadId)) || leads.find(l => l.company === dossier.company);
  
  const recipientEmail = lead?.email;
  if (!recipientEmail) {
    throw new Error(`No verified email address found for ${dossier.company}`);
  }

  const isUSD = dossier.isUSD;
  const subject = isUSD 
    ? `Priority 48-Hour Development Sprint on hold for ${dossier.company}`
    : `Priority 48-Hour Live System on hold for ${dossier.company} (100% Refundable Token)`;

  const body = isUSD 
    ? dossier.outreachCopy.emailEnglish 
    : dossier.outreachCopy.whatsappHinglish;

  const emailRes = await sendRealEmail({
    to: recipientEmail,
    subject,
    text: body
  });

  return {
    success: true,
    delivered: emailRes?.delivered || false,
    messageId: emailRes?.messageId,
    recipientEmail,
    company: dossier.company,
    checkoutUrl: dossier.checkoutUrl
  };
}
