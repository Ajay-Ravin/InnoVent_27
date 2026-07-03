import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plane,
  Shield,
  Lock,
  User,
  Phone,
  Key,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  appShellClass,
  backdropClass,
  shellCardClass,
  panelClass,
  innerPanelClass,
  fieldRowClass,
  inputClass,
  primaryButtonClass,
} from './infrahive-ui';

const modeTabs = [
  { id: 'username', label: 'User ID' },
  { id: 'phone', label: 'Phone + OTP' },
];

const Login = () => {
  const { login, loginWithPhone } = useApp();
  const [authMode, setAuthMode] = useState('username');
  const [showPassword, setShowPassword] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    phone: '',
    otp: '',
  });
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleUsernameLogin = (e) => {
    e.preventDefault();
    setError('');

    const success = login({ username: formData.username, password: formData.password });
    if (!success) {
      setError('Invalid credentials. Please try again.');
    }
  };

  const handlePhoneLogin = (e) => {
    e.preventDefault();
    setError('');

    const success = loginWithPhone(formData.phone, formData.otp);
    if (!success) {
      setError('Invalid phone number or OTP. Phone must be 10 digits, OTP must be 6 digits.');
    }
  };

  return (
    <div className={appShellClass}>
      <div className={backdropClass} />
      <div className="relative z-10 min-h-screen px-4 py-8 lg:px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className={`w-full max-w-5xl ${shellCardClass} overflow-hidden`}
        >
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/5">
              <div className="flex items-start justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 shadow-[0_0_0_1px_rgba(59,130,246,0.12)]">
                    <Plane className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] text-slate-500">InfraHive Secure Access</p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">AeroGuard-320</h1>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/15 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-300">
                  <Shield className="h-4 w-4" />
                  Trusted Session Gate
                </div>
              </div>

              <div className="mb-6 flex rounded-xl border border-white/5 bg-black/20 p-1">
                {modeTabs.map((tab) => {
                  const active = authMode === tab.id;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setAuthMode(tab.id)}
                      className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                        active
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
                          : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 flex items-start gap-3 rounded-lg border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}

              {authMode === 'username' ? (
                <form onSubmit={handleUsernameLogin} className="flex flex-col gap-4">
                  <div className={fieldRowClass}>
                    <label className="text-sm font-medium text-slate-300">Username</label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        placeholder="Enter username"
                        className={`${inputClass} pl-11`}
                        required
                      />
                    </div>
                  </div>

                  <div className={fieldRowClass}>
                    <label className="text-sm font-medium text-slate-300">Password</label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Enter password"
                        className={`${inputClass} pl-11 pr-11`}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition-colors hover:text-slate-200"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <label className="flex items-center gap-2 text-sm text-slate-300">
                      <input
                        type="checkbox"
                        checked={rememberDevice}
                        onChange={(e) => setRememberDevice(e.target.checked)}
                        className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-blue-600 focus:ring-blue-500"
                      />
                      Remember device
                    </label>
                    <button type="button" className="text-sm text-blue-400 transition-colors hover:text-blue-300">
                      Reset credential
                    </button>
                  </div>

                  <button type="submit" className={primaryButtonClass}>
                    Initialize Secure Session
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePhoneLogin} className="flex flex-col gap-4">
                  <div className={fieldRowClass}>
                    <label className="text-sm font-medium text-slate-300">Phone Number</label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit phone number"
                        maxLength={10}
                        className={`${inputClass} pl-11`}
                        required
                      />
                    </div>
                  </div>

                  <div className={fieldRowClass}>
                    <label className="text-sm font-medium text-slate-300">OTP</label>
                    <div className="relative">
                      <Key className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        name="otp"
                        value={formData.otp}
                        onChange={handleInputChange}
                        placeholder="6-digit OTP"
                        maxLength={6}
                        className={`${inputClass} pl-11`}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className={primaryButtonClass}>
                    Initialize Secure Session
                  </button>
                </form>
              )}

              <div className="mt-6 flex items-center justify-between rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Multi-factor access enabled
                </span>
                <span className="inline-flex items-center gap-2 text-blue-300">
                  <Sparkles className="h-4 w-4" />
                  Royal blue control layer
                </span>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowDemo((value) => !value)}
                  className="text-sm text-slate-400 transition-colors hover:text-slate-100"
                >
                  {showDemo ? 'Hide' : 'Show'} demo credentials
                </button>

                {showDemo && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className={`mt-3 ${innerPanelClass} p-4`}
                  >
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Operator access presets</p>
                    <div className="mt-3 space-y-2 text-xs text-slate-300">
                      <div className="rounded-lg border border-white/5 bg-black/20 px-3 py-2 font-mono">Username: nitinmaran | Password: 24022006</div>
                      <div className="rounded-lg border border-white/5 bg-black/20 px-3 py-2 font-mono">Username: annacruze | Password: 01082005</div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 bg-[linear-gradient(180deg,rgba(2,6,23,0.9),rgba(9,9,11,0.98))] p-6 sm:p-8 lg:p-10">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Cyber-industrial slate</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-100">Ultra-premium B2B control deck</h2>
                <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
                  The platform boots into a clean black-slate control surface with micro-borders, royal-blue actions, and dense operational clarity.
                </p>
              </div>

              <div className={`${panelClass} p-5`}>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10">
                    <ArrowRight className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-100">Secure launch path</p>
                    <p className="text-xs text-slate-500">Low-friction auth with hardened shell treatment</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
                  <div className="rounded-lg border border-white/5 bg-black/20 px-3 py-3">Rounded hierarchy</div>
                  <div className="rounded-lg border border-white/5 bg-black/20 px-3 py-3">Blue action state</div>
                  <div className="rounded-lg border border-white/5 bg-black/20 px-3 py-3">Obsidian base</div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-xs text-slate-300">
                  <span className="block text-slate-500">Security</span>
                  Hardened session
                </div>
                <div className="rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-xs text-slate-300">
                  <span className="block text-slate-500">Accent</span>
                  Electric royal blue
                </div>
                <div className="rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-xs text-slate-300">
                  <span className="block text-slate-500">Signal</span>
                  Emerald status marks
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;