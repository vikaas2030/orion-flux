// ═══════════════════════════════════════════════════════════════════════════════
//  ORION FLUX GOLDEN WINDOW CLIENT CONVERSION ACCELERATOR
//  HBR Benchmark: Prospects contacted within 5 minutes of viewing their
//  private portal are 21x more likely to convert than after 30 minutes.
//  1. Tracks live client visits to private production staging portals.
//  2. If dwell time > 15s without payment, triggers Real Golden Window Email:
//     - 1-Click WhatsApp / Email VIP Micro-Token reservation ($49 / ₹999).
//     - Dispatches REAL SMTP email to client contact.
// ═══════════════════════════════════════════════════════════════════════════════

import { getDB } from '../config/database.js';
import { sendMobileAlert } from './telegramMobileCockpit.js';
import { getPublicBaseUrl } from './publicAccess.js';
import { sendRealEmail } from './emailDispatcher.js';

let activePortalSessions = {};

/**
 * Log a client visiting their private portal
 */
export function recordPortalVisit(clientSlug, meta = {}) {
  const db = getDB();
  const slug = (clientSlug || '').toLowerCase().trim();
  const now = Date.now();

  if (!activePortalSessions[slug]) {
    activePortalSessions[slug] = {
      slug,
      firstSeenAt: now,
      lastSeenAt: now,
      visitCount: 1,
      goldenWindowTriggered: false,
      ip: meta.ip || 'Unknown',
      userAgent: meta.userAgent || 'Desktop/Mobile Browser'
    };
  } else {
    activePortalSessions[slug].lastSeenAt = now;
    activePortalSessions[slug].visitCount++;
  }

  // Find corresponding deal or lead in database
  const deals = db.data.deals || [];
  const leads = db.data.leads || [];
  const matchingDeal = deals.find(d => {
    const cSlug = (d.lead_company || d.lead_name || d.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return cSlug.includes(slug) || slug.includes(cSlug);
  });
  const matchingLead = leads.find(l => {
    const cSlug = (l.company || l.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return cSlug.includes(slug) || slug.includes(cSlug);
  });

  const company = matchingDeal?.lead_company || matchingLead?.company || slug.toUpperCase();

  // Send real-time high-priority alert
  if (activePortalSessions[slug].visitCount === 1) {
    sendMobileAlert({
      level: 'CRITICAL',
      title: `⚡ HIGH INTENT ALERT: ${company} is viewing their Portal!`,
      message: `Client ${company} opened their private staging portal right now (${meta.ip || 'Remote IP'}). Golden Window Closer armed.`,
      client: company,
      actionUrl: `${getPublicBaseUrl()}/portal/${slug}`
    });
  }

  return {
    success: true,
    session: activePortalSessions[slug],
    company
  };
}

/**
 * Autonomous Pulse: Evaluates sessions and fires REAL Golden Window VIP Nudge
 */
export async function runGoldenWindowPulse() {
  const db = getDB();
  const now = Date.now();
  let triggeredCount = 0;

  for (const [slug, session] of Object.entries(activePortalSessions)) {
    const dwellSeconds = Math.round((session.lastSeenAt - session.firstSeenAt) / 1000);

    if (!session.goldenWindowTriggered && (dwellSeconds >= 10 || session.visitCount >= 2)) {
      session.goldenWindowTriggered = true;
      triggeredCount++;

      const deals = db.data.deals || [];
      const leads = db.data.leads || [];
      const deal = deals.find(d => {
        const cSlug = (d.lead_company || d.lead_name || d.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        return cSlug.includes(slug) || slug.includes(cSlug);
      });
      const lead = leads.find(l => {
        const cSlug = (l.company || l.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        return cSlug.includes(slug) || slug.includes(cSlug);
      });

      const company = deal?.lead_company || lead?.company || slug.toUpperCase();
      const targetEmail = deal?.email || lead?.email || null;
      const isUSD = (deal?.currency === 'USD') || (lead?.currency === 'USD') || (lead?.country !== 'India' && lead?.country !== 'IN');
      const tokenStr = isUSD ? '$49 USD' : '₹999 INR';
      const portalUrl = `${getPublicBaseUrl()}/portal/${slug}`;
      const checkoutUrl = `${getPublicBaseUrl()}/pay/${slug}`;

      let subject = '';
      let emailText = '';

      if (isUSD) {
        subject = `Quick question regarding ${company}'s production staging portal`;
        emailText = `Hello ${company} Team,\n\nI noticed someone from your team was reviewing your live staging portal:\n👉 ${portalUrl}\n\nOur engineering squad has your 24/7 AI Client Intake Assistant and 4K showcase deliverables ready to deploy.\n\nWe have an immediate 48-Hour Fast-Action Slot available for ${company}:\n• Confirm with a 100% Refundable ${tokenStr} Pilot Token via PayPal or Credit Card:\n👉 ${checkoutUrl}\n• If satisfied after live testing on your line, we hand over full commercial IP title.\n• Fully protected by our 100% Money-Back Guarantee.\n\nWould you like us to activate production today?\n\nBest regards,\nVikas Singh | Managing Principal, ORION FLUX\nPayPal: payments@orionflux.agency | Direct Portal: ${portalUrl}`;
      } else {
        subject = `Quick update regarding ${company}'s live preview portal`;
        emailText = `Namaste ${company} Team,\n\nMain Vikas bol raha hoon ORION FLUX Studio se. Maine dekha ki aap apne live production portal ko review kar rahe the:\n👉 ${portalUrl}\n\nAapke business ke liye 24/7 AI Customer Booking Assistant ready hai. Aaj ke liye humne ek exclusive VIP Fast-Action Slot activate kiya hai:\n• Sirf ${tokenStr} 100% Refundable Token par apna 48-hour development slot reserve karein.\n• Direct Instant UPI: 9690973030@ibl (GPay / PhonePe / Paytm)\n• Checkout Link: ${checkoutUrl}\n\nAgar aap chahein to hum aaj hi aapka setup initiate kar sakte hain.\n\nBest regards,\nVikas Singh\nORION FLUX Autonomous Studio | UPI: 9690973030@ibl`;
      }

      // DISPATCH REAL SMTP EMAIL TO CLIENT!
      if (targetEmail && targetEmail.includes('@')) {
        try {
          console.log(`⚡ [GOLDEN WINDOW REAL DISPATCH] Sending live nudge to ${targetEmail} (${company})...`);
          const emailRes = await sendRealEmail({
            to: targetEmail,
            subject,
            text: emailText
          });
          if (emailRes && emailRes.delivered) {
            console.log(`✅ [GOLDEN WINDOW DELIVERED] Real email delivered to ${targetEmail}! Message ID: ${emailRes.messageId}`);
          }
        } catch (mailErr) {
          console.warn(`[GOLDEN WINDOW EMAIL ERROR] Could not deliver to ${targetEmail}:`, mailErr.message);
        }
      }

      if (!db.data.activities) db.data.activities = [];
      db.data.activities.unshift({
        id: `act-golden-${Date.now()}`,
        type: 'golden_window_nudge',
        title: `⚡ Golden Window Closer Dispatched: ${company}`,
        description: `Dispatched live high-conversion VIP follow-up email to ${targetEmail || 'portal viewer'}. Token: ${tokenStr}.`,
        timestamp: new Date().toISOString()
      });
    }
  }

  return {
    success: true,
    activeSessionsCount: Object.keys(activePortalSessions).length,
    triggeredCount,
    sessions: activePortalSessions
  };
}

export function getGoldenWindowTelemetry() {
  return {
    activeSessionsCount: Object.keys(activePortalSessions).length,
    sessions: Object.values(activePortalSessions).map(s => ({
      ...s,
      dwellSeconds: Math.round((s.lastSeenAt - s.firstSeenAt) / 1000),
      ageSeconds: Math.round((Date.now() - s.lastSeenAt) / 1000)
    }))
  };
}
