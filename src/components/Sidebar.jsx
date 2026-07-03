import { motion } from 'framer-motion';
import { LayoutDashboard, Wrench, FlaskConical, Box, Settings, Plane, Shield, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  navItemBaseClass,
  navItemActiveClass,
  navItemInactiveClass,
  panelClass,
} from './infrahive-ui';

const sidebarItems = [
  { id: 'telemetry', label: 'Telemetry Overview', icon: LayoutDashboard },
  { id: 'diagnostics', label: 'Diagnostics Control', icon: Wrench },
  { id: 'simulation', label: 'Physics Simulation', icon: FlaskConical },
  { id: 'twin', label: 'Twin Viewport', icon: Box },
  { id: 'settings', label: 'System Settings', icon: Settings },
];

const Sidebar = () => {
  const { activeTab, setActiveTab, logout, user } = useApp();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-zinc-900 bg-[#0c0e17] p-4">
      <div className="mb-4 rounded-2xl border border-white/5 bg-black/20 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 shadow-[0_0_0_1px_rgba(59,130,246,0.12)]">
            <Plane className="h-6 w-6 text-blue-400" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">InfraHive Platform</p>
            <h1 className="text-sm font-semibold text-slate-100">AeroGuard-320</h1>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              whileTap={{ scale: 0.99 }}
              className={`${navItemBaseClass} ${active ? navItemActiveClass : navItemInactiveClass}`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>

      <div className={`mt-4 ${panelClass} p-4`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/5 bg-white/5 text-slate-100">
            <span className="text-sm font-semibold">{user?.username?.[0]?.toUpperCase() || 'U'}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-100">{user?.username || user?.phone || 'Operator'}</p>
            <div className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/15 bg-emerald-500/10 px-2 py-1 text-[11px] font-medium text-emerald-300">
              <Shield className="h-3.5 w-3.5" />
              Authenticated
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={logout}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-white/5 bg-white/5 px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-slate-100"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;