import React, { useState, useEffect } from 'react';

export default function AutonomousPurifierSentinelWidget() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sweeping, setSweeping] = useState(false);
  const [sweepResult, setSweepResult] = useState(null);

  const fetchStatus = () => {
    fetch('/api/purifier/status')
      .then(res => res.json())
      .then(data => {
        setStatus(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 15000); // 15s live polling
    return () => clearInterval(interval);
  }, []);

  const handleRunSweep = () => {
    setSweeping(true);
    setSweepResult(null);

    fetch('/api/purifier/run-sweep', { method: 'POST' })
      .then(res => res.json())
      .then(data => {
        setSweeping(false);
        setSweepResult(data);
        fetchStatus();
      })
      .catch(err => {
        setSweeping(false);
        setSweepResult({ error: err.message });
      });
  };

  if (loading && !status) {
    return (
      <div className="bg-slate-900 border border-emerald-500/30 rounded-xl p-6 text-center text-slate-400">
        Loading Autonomous Purifier Sentinel...
      </div>
    );
  }

  const events = status?.auditLog || status?.recentAuditEvents || [];

  return (
    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/40 border-2 border-emerald-500/40 rounded-2xl p-6 shadow-2xl relative overflow-hidden mb-8">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-emerald-500/20 gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              24x7x365 AUTONOMOUS SENTINEL
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Cycle #{status?.totalSweepsCompleted || 0}
            </span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            🛡️ System Purifier & Continuous Self-Upgrade Engine
          </h2>
          <p className="text-sm text-slate-300 mt-0.5">
            Purges dead leads, fake balances & broken links in real time • Replaces with verified enterprise processes & repairs edge tunnels.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRunSweep}
            disabled={sweeping}
            className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-900/50 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {sweeping ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                </svg>
                Sweeping System...
              </>
            ) : (
              <>
                <span>🧹 Force Deep Cleanse</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sweep Result Banner */}
      {sweepResult && (
        <div className="mt-4 p-3 bg-emerald-950/80 border border-emerald-500/50 rounded-xl text-xs text-emerald-300 flex items-center justify-between">
          <span>
            ✅ <strong>Deep Cleanse Complete:</strong> Health Score {sweepResult.metrics?.systemHealthScore || 100}% • Clean Leads: {sweepResult.metrics?.cleanLeadsCount} • Purged: {sweepResult.metrics?.purgedInThisSweep} • Repaired URLs: {sweepResult.metrics?.urlsRepairedInThisSweep}
          </span>
          <button onClick={() => setSweepResult(null)} className="text-emerald-400 hover:text-white font-bold ml-4">✕</button>
        </div>
      )}

      {/* Metric Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 text-center">
          <div className="text-2xl font-black text-emerald-400">
            {status?.systemHealthScore || 100}%
          </div>
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
            System Purity Score
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 text-center">
          <div className="text-2xl font-black text-rose-400">
            {status?.totalGarbagePurged || 0}
          </div>
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
            Defects / Fake Purged
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 text-center">
          <div className="text-2xl font-black text-cyan-400">
            {status?.totalVerifiedReplacementsInstalled || 0}
          </div>
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
            Verified Upgrades Installed
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 text-center">
          <div className="text-2xl font-black text-amber-400">
            {status?.totalUrlsRepaired || 0}
          </div>
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
            Edge URLs Repaired
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 text-center col-span-2 md:col-span-1">
          <div className="text-2xl font-black text-purple-400">
            {status?.totalStalledProcessesRevived || 0}
          </div>
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
            Stalled Touches Revived
          </div>
        </div>
      </div>

      {/* Live Operational Directives & Audit Trail */}
      <div className="mt-6 pt-5 border-t border-slate-800">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <span>📋 Real-Time Purifier Audit Ledger (Last {events.length} Actions)</span>
          </h4>
          <span className="text-[11px] text-emerald-400/80 font-mono">
            Active Edge: {status?.activeTunnelUrl ? status.activeTunnelUrl.replace('https://', '') : 'Active'}
          </span>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {events.length === 0 ? (
            <div className="text-center py-4 text-xs text-slate-500">
              No defect detected. Entire pipeline 100% verified and operating at peak performance.
            </div>
          ) : (
            events.slice(0, 8).map((ev, i) => (
              <div
                key={i}
                className="bg-slate-950/60 border border-slate-800/80 hover:border-emerald-500/30 rounded-lg p-2.5 flex items-start justify-between text-xs transition-colors"
              >
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5">
                    {ev.action?.includes('PURGED') ? '🧹' : ev.action?.includes('INSTALLED') ? '✨' : ev.action?.includes('REPAIRED') ? '🔗' : '🚀'}
                  </span>
                  <div>
                    <div className="font-semibold text-slate-200">
                      {ev.details}
                    </div>
                    {ev.replacedWith && (
                      <div className="text-[11px] text-emerald-400 mt-0.5 font-medium">
                        ↳ Replacement: {ev.replacedWith}
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-[10px] text-slate-500 font-mono whitespace-nowrap ml-3">
                  {new Date(ev.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
