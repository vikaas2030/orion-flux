import express from 'express';
import {
  runPurifierSweep,
  getPurifierStatus
} from '../services/autonomousSystemPurifier.js';

const router = express.Router();

/**
 * GET /api/purifier/status
 * Returns real-time health score, sweep counts, purged counts, and active upgrades
 */
router.get('/status', (req, res) => {
  try {
    const status = getPurifierStatus();
    res.json(status);
  } catch (err) {
    res.status(500).json({ error: true, message: err.message });
  }
});

/**
 * POST /api/purifier/run-sweep
 * Force-triggers an immediate full-system sweep to detect and purge defective processes
 */
router.post('/run-sweep', async (req, res) => {
  try {
    const result = await runPurifierSweep();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: true, message: err.message });
  }
});

/**
 * GET /api/purifier/audit-log
 * Full chronological log of all purged processes and verified replacements
 */
router.get('/audit-log', (req, res) => {
  try {
    const status = getPurifierStatus();
    res.json({
      success: true,
      healthScore: status.systemHealthScore,
      totalPurged: status.totalGarbagePurged,
      totalVerifiedInstalled: status.totalVerifiedReplacementsInstalled,
      totalUrlsRepaired: status.totalUrlsRepaired,
      totalStalledRevived: status.totalStalledProcessesRevived,
      events: status.auditLog || []
    });
  } catch (err) {
    res.status(500).json({ error: true, message: err.message });
  }
});

export default router;
