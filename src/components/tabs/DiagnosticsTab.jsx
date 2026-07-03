import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, 
  AlertTriangle, 
  ShieldAlert, 
  Timer,
  Gauge,
  Power,
  Zap
} from 'lucide-react';
import { panelClass, sectionTitleClass, sectionSubtitleClass, inputClass, selectClass } from '../infrahive-ui';

const DiagnosticsTab = () => {
  const [timelineFrame, setTimelineFrame] = useState(20);
  const [deploymentSpeed, setDeploymentSpeed] = useState(4);
  const [faults, setFaults] = useState({
    jammedLinkage: false,
    asymmetricBrake: false,
    hydraulicDropout: false
  });
  const [emergencyBlowDown, setEmergencyBlowDown] = useState(false);

  const handleFaultToggle = (fault) => {
    setFaults(prev => ({ ...prev, [fault]: !prev[fault] }));
  };

  const handleEmergencyBlowDown = () => {
    if (!emergencyBlowDown) {
      if (confirm('WARNING: This will simulate emergency nitrogen bottle deployment. Continue?')) {
        setEmergencyBlowDown(true);
        setTimeout(() => setEmergencyBlowDown(false), 3000);
      }
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={sectionTitleClass}>Diagnostics & Operational Control Deck</h2>
          <p className={`${sectionSubtitleClass} mt-1`}>Fault injection, timeline control, and emergency systems</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-400">Frame:</span>
          <span className="rounded-lg border border-blue-500/15 bg-blue-500/10 px-3 py-1 font-mono text-lg text-blue-300">{timelineFrame}/40</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timeline Scrubbing */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Timer className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-slate-100">Granular Timeline Scrubbing</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-slate-400 text-sm mb-2 block">
                Cycle Frame Position (1-40)
              </label>
              <input
                type="range"
                min="1"
                max="40"
                value={timelineFrame}
                onChange={(e) => setTimelineFrame(parseInt(e.target.value))}
                className="w-full h-2 cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>Frame 1</span>
                <span>Frame 40</span>
              </div>
            </div>
              <div className="rounded-lg border border-white/5 bg-black/20 p-4">
                <div className="mb-2 text-xs text-slate-500">Current Phase</div>
                <div className="font-medium text-slate-100">
                {timelineFrame < 10 ? 'Extension Phase' : 
                 timelineFrame < 20 ? 'Transition Phase' :
                 timelineFrame < 30 ? 'Lock-Down Phase' : 'Complete'}
              </div>
              {timelineFrame === 18 && (
                  <div className="mt-2 flex items-center gap-1 text-xs text-amber-400">
                  <AlertTriangle className="w-3 h-3" />
                  Close-clearance evaluation point
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Deployment Speed Governor */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Gauge className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-slate-100">Variable Deployment Speed Governor</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-slate-400 text-sm mb-2 block">
                Cycle Duration: {deploymentSpeed} seconds
              </label>
              <input
                type="range"
                min="4"
                max="15"
                value={deploymentSpeed}
                onChange={(e) => setDeploymentSpeed(parseInt(e.target.value))}
                className="w-full h-2 cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>Fast (4s)</span>
                <span>Emergency (15s)</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-emerald-500/15 bg-emerald-500/10 p-3 text-center">
                <div className="text-xs text-emerald-300">Normal Mode</div>
                <div className="font-bold text-slate-100">4-6s</div>
              </div>
              <div className="rounded-lg border border-amber-500/15 bg-amber-500/10 p-3 text-center">
                <div className="text-xs text-amber-300">Emergency</div>
                <div className="font-bold text-slate-100">12-15s</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Fault Injection Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <h3 className="font-semibold text-slate-100">Dynamic Fault Injection Panel</h3>
          </div>
          <div className="space-y-3">
            <label className="flex items-center justify-between rounded-lg border border-white/5 bg-black/20 p-3 cursor-pointer transition-colors hover:bg-white/5">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={faults.jammedLinkage}
                  onChange={() => handleFaultToggle('jammedLinkage')}
                  className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm text-slate-100">Jammed Mechanical Linkage</div>
                  <div className="text-xs text-slate-500">Simulates mechanical binding</div>
                </div>
              </div>
              {faults.jammedLinkage && <AlertTriangle className="w-4 h-4 text-amber-400" />}
            </label>

            <label className="flex items-center justify-between rounded-lg border border-white/5 bg-black/20 p-3 cursor-pointer transition-colors hover:bg-white/5">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={faults.asymmetricBrake}
                  onChange={() => handleFaultToggle('asymmetricBrake')}
                  className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm text-slate-100">Asymmetric Brake Lockup</div>
                  <div className="text-xs text-slate-500">Single-wheel brake failure</div>
                </div>
              </div>
              {faults.asymmetricBrake && <AlertTriangle className="w-4 h-4 text-amber-400" />}
            </label>

            <label className="flex items-center justify-between rounded-lg border border-white/5 bg-black/20 p-3 cursor-pointer transition-colors hover:bg-white/5">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={faults.hydraulicDropout}
                  onChange={() => handleFaultToggle('hydraulicDropout')}
                  className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm text-slate-100">Hydraulic Pump Drop-out</div>
                  <div className="text-xs text-slate-500">Primary system failure</div>
                </div>
              </div>
              {faults.hydraulicDropout && <AlertTriangle className="w-4 h-4 text-amber-400" />}
            </label>
          </div>

          {Object.values(faults).some(v => v) && (
            <div className="mt-4 rounded-lg border border-amber-500/15 bg-amber-500/10 p-3">
              <div className="flex items-center gap-2 text-sm text-amber-300">
                <AlertTriangle className="w-4 h-4" />
                {Object.values(faults).filter(v => v).length} fault(s) active
              </div>
            </div>
          )}
        </motion.div>

        {/* Emergency Blow-Down Switch */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Power className="w-5 h-5 text-rose-400" />
            <h3 className="font-semibold text-slate-100">Emergency Blow-Down System</h3>
          </div>
          <div className="space-y-4">
            <div className="rounded-lg border border-rose-500/15 bg-rose-500/10 p-4">
              <div className="mb-2 text-xs text-slate-500">Nitrogen Bottle Deployment</div>
              <div className="mb-3 text-sm text-slate-100">
                Backup system to lock gear down during hydraulic failure
              </div>
              <button
                onClick={handleEmergencyBlowDown}
                disabled={emergencyBlowDown}
                className={`w-full py-3 rounded-lg font-semibold transition-all ${
                  emergencyBlowDown
                    ? 'bg-emerald-500 text-white'
                    : 'bg-blue-600 hover:bg-blue-500 text-white'
                }`}
              >
                {emergencyBlowDown ? (
                  <span className="flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4" />
                    DEPLOYED
                  </span>
                ) : (
                  'EMERGENCY BLOW-DOWN'
                )}
              </button>
            </div>
            <div className="text-xs text-slate-500">
              System pressure: {emergencyBlowDown ? 'ACTIVE' : 'STANDBY'}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DiagnosticsTab;
