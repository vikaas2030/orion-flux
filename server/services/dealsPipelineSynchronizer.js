// ═════════════════════════════════════════════════════════════════════
//  DEALS PIPELINE SYNCHRONIZER (ORION FLUX VIP ENGINE)
//  Synchronizes all discovered leads into high-velocity pipeline deals
//  Configured for instant closing with ₹999 / $49 refundable pilot token
// ═════════════════════════════════════════════════════════════════════

import { getDB } from '../config/database.js';

export function syncAllLeadsToPipeline() {
  const db = getDB();
  const leads = db.data.leads || [];
  if (!db.data.deals) db.data.deals = [];
  const deals = db.data.deals;

  let addedCount = 0;

  for (const lead of leads) {
    const leadId = lead.id;
    const company = lead.company || lead.name || 'Valued Business';
    const slug = company.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const alreadyLinked = deals.some(d =>
      String(d.lead_id) === String(leadId) ||
      String(d.leadId) === String(leadId) ||
      d.lead_company?.toLowerCase() === company.toLowerCase() ||
      d.clientSlug === slug
    );

    if (!alreadyLinked) {
      const isUSD = lead.currency === 'USD' || lead.currency === 'GBP' || lead.currency === 'AED' || lead.currency === 'EUR' || (lead.country && lead.country !== 'India' && lead.country !== 'IN');
      const totalValue = lead.pricingTotal || (isUSD ? 2400 : 15000);
      const pilotAdvance = isUSD ? 49 : 999;

      const newDeal = {
        id: `deal_${leadId}`,
        title: `${company} — 24/7 AI Client Intake & 4K Suite`,
        lead_id: leadId,
        leadId: leadId,
        lead_name: lead.name || company,
        lead_company: company,
        clientSlug: slug,
        value: totalValue,
        advance: pilotAdvance,
        advanceFee: pilotAdvance,
        currency: lead.currency || (isUSD ? 'USD' : 'INR'),
        stage: lead.followupStep > 0 ? 'negotiation' : 'proposal',
        status: 'active',
        probability: 90,
        phone: lead.phone || null,
        email: lead.email || null,
        city: lead.city || 'Global Metro',
        country: lead.country || (isUSD ? 'International' : 'India'),
        deliverables: 'Sub-2s WhatsApp AI Booking Assistant, 4K Retina CineFlow Video Showcase, Net-Zero Section 22 Invoice',
        clientPortalUrl: `/portal/${slug}`,
        hasVideoPackage: true,
        videoPackageId: `VID-4K-${Math.floor(100000 + Math.random() * 900000)}`,
        created_at: new Date().toISOString()
      };

      deals.unshift(newDeal);
      addedCount++;
    }
  }

  if (addedCount > 0) {
    if (!db.data.activities) db.data.activities = [];
    db.data.activities.unshift({
      id: `act-sync-${Date.now()}`,
      type: 'deals_pipeline_synced',
      title: `⚡ Synced ${addedCount} Leads to Active Deals Pipeline`,
      description: `All leads now armed with ₹999 / $49 refundable pilot advance & 1-tap WhatsApp closing rails.`,
      timestamp: new Date().toISOString()
    });
    db.save();
  }

  return {
    success: true,
    addedCount,
    totalDeals: deals.length
  };
}
