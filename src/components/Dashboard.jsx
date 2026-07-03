import { AnimatePresence, motion } from 'framer-motion';
import { Plane, Activity, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Sidebar from './Sidebar';
import TelemetryTab from './tabs/TelemetryTab';
import DiagnosticsTab from './tabs/DiagnosticsTab';
import SimulationTab from './tabs/SimulationTab';
import TwinTab from './tabs/TwinTab';
import SettingsTab from './tabs/SettingsTab';
import {
  appShellClass,
  backdropClass,
  panelClass,
  sectionSubtitleClass,
  sectionTitleClass,
  statusPillClass,
} from './infrahive-ui';

const tabLabels = {
  telemetry: 'Telemetry Overview',
  diagnostics: 'Diagnostics Control',
  simulation: 'Physics Simulation',
  twin: 'Twin Viewport',
  settings: 'System Settings',
};

const Dashboard = () => {
  const { activeTab, setActiveTab, user } = useApp();

  const renderTab = () => {
    switch (activeTab) {
      case 'telemetry':
        return <TelemetryTab />;
      case 'diagnostics':
        return <DiagnosticsTab />;
      case 'simulation':
        return <SimulationTab />;
      case 'twin':
        return <TwinTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <TelemetryTab />;
    }
  };

  return (
    <div className={`${appShellClass} flex overflow-hidden`}>
      <Sidebar />

      <div className="relative flex min-h-screen flex-1 flex-col overflow-hidden bg-[#020617]">
        <div className={backdropClass} />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

        <header className="relative z-10 border-b border-white/5 bg-black/20 px-5 py-4 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-slate-500">InfraHive Enterprise Deck</p>
              <h1 className={`${sectionTitleClass} mt-2 flex items-center gap-3`}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/15 bg-blue-500/10 text-blue-400">
                  <Plane className="h-5 w-5" />
                </span>
                {tabLabels[activeTab]}
              </h1>
              <p className={`${sectionSubtitleClass} mt-2`}>Cyber-industrial slate shell with micro-borders and high-contrast operational accents.</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className={statusPillClass}>
                <Activity className="h-4 w-4 text-emerald-400" />
                Live systems nominal
              </div>
              <div className={statusPillClass}>
                <ShieldCheck className="h-4 w-4 text-blue-400" />
                Secure session active
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('telemetry')}
                className="rounded-lg border border-white/5 bg-white/5 px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-blue-600 hover:text-white"
              >
                Reset to telemetry
              </button>
            </div>
          </div>
        </header>

        <main className="relative z-10 flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <div className={`relative ${panelClass} min-h-[calc(100vh-10rem)] overflow-hidden p-4 sm:p-6 lg:p-8`}>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(59,130,246,0.08),transparent_30%,rgba(16,185,129,0.05)_65%,transparent_100%)]" />
            <div className="relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  {renderTab()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>{user?.username || user?.phone || 'Operator'} connected to {tabLabels[activeTab]}</span>
            <span>Obsidian base · 1px borders · royal blue action state</span>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;