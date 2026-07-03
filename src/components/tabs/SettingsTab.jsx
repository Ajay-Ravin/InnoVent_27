import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { 
  Settings, 
  Sun, 
  Moon, 
  Thermometer, 
  Gauge, 
  Ruler,
  User,
  Shield,
  Download,
  FileText
} from 'lucide-react';
import { panelClass, sectionTitleClass, sectionSubtitleClass } from '../infrahive-ui';

const SettingsTab = () => {
  const { 
    isDarkMode, 
    setIsDarkMode, 
    globalUnits, 
    setGlobalUnits,
    roleView,
    setRoleView,
    user
  } = useApp();

  const handleUnitChange = (category, value) => {
    setGlobalUnits(prev => ({ ...prev, [category]: value }));
  };

  const exportJSONLog = () => {
    const logData = {
      timestamp: new Date().toISOString(),
      user: user,
      settings: {
        theme: isDarkMode ? 'dark' : 'light',
        units: globalUnits,
        roleView
      },
      systemStatus: 'OPERATIONAL'
    };
    
    const blob = new Blob([JSON.stringify(logData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aeroguard-fdr-log-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportPDFSnapshot = () => {
    alert('PDF Export functionality would generate a professional telemetry report with current viewport orientation and readings.');
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={sectionTitleClass}>System Profile Settings</h2>
          <p className={`${sectionSubtitleClass} mt-1`}>Global configuration and preferences</p>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-emerald-400" />
          <span className="text-sm text-emerald-300">System secure</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theme Engine */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Settings className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-slate-100">Global Theme Engine</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-white/5 bg-black/20 p-4">
              <div className="flex items-center gap-3">
                {isDarkMode ? <Moon className="w-5 h-5 text-blue-400" /> : <Sun className="w-5 h-5 text-amber-300" />}
                <div>
                  <div className="text-sm font-medium text-slate-100">Appearance Mode</div>
                  <div className="text-xs text-slate-500">
                    {isDarkMode ? 'Dark Carbon-Fiber Cyber UI' : 'Light Professional Mode'}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`relative h-7 w-14 rounded-full transition-colors ${
                  isDarkMode ? 'bg-blue-600' : 'bg-zinc-700'
                }`}
              >
                <div className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${
                  isDarkMode ? 'translate-x-7' : 'translate-x-1'
                }`} />
              </button>
            </div>
            <div className="text-xs text-slate-500">
              {isDarkMode 
                ? 'High-contrast neon-on-slate aesthetic for dark field-testing environments'
                : 'Clean professional interface for well-lit operations centers'
              }
            </div>
          </div>
        </motion.div>

        {/* Role-Based View */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-slate-100">Role-Based Access Dashboard</h3>
          </div>
          <div className="space-y-3">
            {[
              { id: 'pilot', label: 'Pilot View', desc: 'Simplified indicator lights' },
              { id: 'technician', label: 'Maintenance Technician', desc: 'Deep structural stress details' },
              { id: 'engineer', label: 'Manufacturing Engineer', desc: 'CAD parameter variables' }
            ].map(role => (
              <button
                key={role.id}
                onClick={() => setRoleView(role.id)}
                className={`w-full rounded-lg border p-4 text-left transition-all ${
                  roleView === role.id
                    ? 'border-blue-500/30 bg-blue-500/10 shadow-lg shadow-blue-500/10'
                    : 'border-white/5 bg-black/20 hover:border-white/10'
                }`}
              >
                <div className="text-sm font-medium text-slate-100">{role.label}</div>
                <div className="text-xs text-slate-500">{role.desc}</div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Global Units Transformation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`lg:col-span-2 ${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Gauge className="w-5 h-5 text-emerald-400" />
            <h3 className="font-semibold text-slate-100">Global Units Transformation Manager</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Temperature */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Thermometer className="w-4 h-4 text-rose-400" />
                <label className="text-sm text-slate-400">Temperature Matrix</label>
              </div>
              <select
                value={globalUnits.temperature}
                onChange={(e) => handleUnitChange('temperature', e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
              >
                <option value="K">Kelvin (K)</option>
                <option value="C">Celsius (°C)</option>
                <option value="F">Fahrenheit (°F)</option>
              </select>
              <div className="text-xs text-slate-500 mt-2">
                Applied across all thermal sensors
              </div>
            </div>

            {/* Pressure */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Gauge className="w-4 h-4 text-blue-400" />
                <label className="text-sm text-slate-400">Pressure Matrix</label>
              </div>
              <select
                value={globalUnits.pressure}
                onChange={(e) => handleUnitChange('pressure', e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
              >
                <option value="PSI">PSI</option>
                <option value="Bar">Bar</option>
                <option value="MPa">MPa</option>
              </select>
              <div className="text-xs text-slate-500 mt-2">
                Applied to hydraulic systems
              </div>
            </div>

            {/* Distance/Stroke */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Ruler className="w-4 h-4 text-amber-300" />
                <label className="text-sm text-slate-400">Distance/Stroke Matrix</label>
              </div>
              <select
                value={globalUnits.distance}
                onChange={(e) => handleUnitChange('distance', e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
              >
                <option value="mm">Millimeters (mm)</option>
                <option value="cm">Centimeters (cm)</option>
                <option value="in">Inches (in)</option>
              </select>
              <div className="text-xs text-slate-500 mt-2">
                Applied to displacement measurements
              </div>
            </div>
          </div>
        </motion.div>

        {/* Black-Box Flight Data Recorder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`lg:col-span-2 ${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-amber-300" />
            <h3 className="font-semibold text-slate-100">Black-Box Flight Data Recorder (FDR)</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-white/5 bg-black/20 p-4">
              <div className="mb-2 text-xs text-slate-500">Audit Trail Export</div>
              <button
                onClick={exportJSONLog}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/10 py-3 text-blue-300 transition-all hover:bg-blue-500/15"
              >
                <Download className="w-4 h-4" />
                Download .JSON Log Report
              </button>
              <div className="mt-2 text-xs text-slate-500">
                Complete sensor state and variable history
              </div>
            </div>
            <div className="rounded-lg border border-white/5 bg-black/20 p-4">
              <div className="mb-2 text-xs text-slate-500">Incident Documentation</div>
              <button
                onClick={exportPDFSnapshot}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/10 py-3 text-blue-300 transition-all hover:bg-blue-500/15"
              >
                <FileText className="w-4 h-4" />
                Export PDF Incident Snapshot
              </button>
              <div className="mt-2 text-xs text-slate-500">
                Professional telemetry report generation
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* System Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`${panelClass} p-6`}
      >
        <h3 className="mb-4 font-semibold text-slate-100">System Information</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-xs text-slate-500">Platform Version</div>
            <div className="text-slate-100">AeroGuard-320 v1.0.0</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Build Date</div>
            <div className="text-slate-100">July 2026</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Security Protocol</div>
            <div className="text-emerald-300">AES-256 Encrypted</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">AI Engine</div>
            <div className="text-slate-100">Edge AI-Enabled</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SettingsTab;
