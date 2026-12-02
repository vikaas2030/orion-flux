import express from 'express';
import { getDB } from '../config/database.js';
import { getTransporter } from '../services/emailDispatcher.js';

const router = express.Router();

// GET /api/settings
router.get('/', (req, res) => {
  try {
    const db = getDB();
    const settings = db.data.settings || {};
    const raw = Object.entries(settings).map(([key, value]) => ({ key, value }));
    res.json({ settings, raw });
  } catch (err) {
    res.status(500).json({ error: true, message: err.message });
  }
});

// PUT /api/settings
router.put('/', (req, res) => {
  try {
    const db = getDB();
    if (!db.data.settings) {
      db.data.settings = {};
    }
    const updates = req.body;
    Object.entries(updates).forEach(([key, value]) => {
      db.data.settings[key] = value;
    });
    db.save();
    res.json({ message: 'Settings updated successfully', settings: db.data.settings });
  } catch (err) {
    res.status(500).json({ error: true, message: err.message });
  }
});

// POST /api/settings/reload-db — Hot-reload database from disk into memory
router.post('/reload-db', (req, res) => {
  try {
    const db = getDB();
    const data = db.reload();
    res.json({
      success: true,
      message: 'Database successfully hot-reloaded from disk',
      leadsCount: data.leads?.length || 0,
      dealsCount: data.deals?.length || 0
    });
  } catch (err) {
    res.status(500).json({ error: true, message: err.message });
  }
});

// POST /api/settings/test-email
router.post('/test-email', async (req, res) => {
  try {
    const db = getDB();
    const settings = db.data.settings || {};
    const relayUrl = process.env.GMAIL_HTTPS_RELAY_URL || settings.gmail_https_relay_url;
    const brevoKey = process.env.BREVO_API_KEY || settings.brevo_api_key;

    if (relayUrl && relayUrl.startsWith('https://')) {
      const ping = await fetch(relayUrl, { method: 'GET', signal: AbortSignal.timeout(8000) }).catch(() => null);
      if (ping && ping.status < 500) {
        return res.json({
          success: true,
          message: '✅ Cloud Port-443 Gmail HTTPS Relay URL is configured and reachable! Cloud emails will deliver 24x7 without SMTP port blocks.'
        });
      }
      return res.status(400).json({
        success: false,
        message: '⚠️ GMAIL_HTTPS_RELAY_URL saved, but endpoint probe failed. Ensure Apps Script is deployed as Web App with access "Anyone".'
      });
    }

    if (brevoKey) {
      return res.json({
        success: true,
        message: '✅ Brevo HTTPS API Key configured! Cloud emails deliver via Port 443.'
      });
    }

    const transporter = getTransporter();
    if (!transporter) {
      return res.status(400).json({
        success: false,
        message: 'No Gmail credentials or Cloud HTTPS Relay configured. On Render Free Tier, configure Gmail HTTPS Relay URL or Brevo API Key.'
      });
    }

    await Promise.race([
      transporter.verify(),
      new Promise((_, reject) => setTimeout(() => reject(new Error('SMTP Port 465/587 timeout (Render Free blocks outbound SMTP — use Port-443 Gmail HTTPS Relay URL or Brevo API Key)')), 7000))
    ]);

    res.json({
      success: true,
      message: '✅ Gmail SMTP Connected Successfully! The system is now ready to send automated emails directly to clients.'
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: `❌ Email Connection Error: ${err.message}`
    });
  }
});

export default router;
