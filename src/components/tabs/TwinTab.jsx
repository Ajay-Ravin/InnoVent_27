import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Box, 
  Eye, 
  Flame, 
  MapPin, 
  UnfoldHorizontal,
  Camera,
  Volume2,
  Thermometer,
  Gauge,
  Activity,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { panelClass, sectionTitleClass, sectionSubtitleClass } from '../infrahive-ui';

const TwinTab = () => {
  const { globalUnits } = useApp();
  const [spatialFeatures, setSpatialFeatures] = useState({
    xrayMode: false,
    heatmap: false,
    callouts: false,
    explodedView: false
  });
  const [explodedValue, setExplodedValue] = useState(0);
  const [cameraView, setCameraView] = useState('hangar');
  const [audioEnabled, setAudioEnabled] = useState(false);

  const componentTelemetry = [
    {
      name: 'Main Shock Strut Housing',
      temperature: 65,
      pressure: 2980,
      lvdtCrack: 0.02,
      strain: 245
    },
    {
      name: 'Torque Link Assembly',
      temperature: 58,
      pressure: 0,
      lvdtCrack: 0,
      strain: 380
    },
    {
      name: 'Tire/Axle Assembly',
      temperature: 42,
      pressure: 35,
      lvdtCrack: 0,
      strain: 120
    },
    {
      name: 'Drag Brace Linkages',
      temperature: 52,
      pressure: 0,
      lvdtCrack: 0.01,
      strain: 180
    }
  ];

  const toggleFeature = (feature) => {
    setSpatialFeatures(prev => ({ ...prev, [feature]: !prev[feature] }));
  };

  const convertTemp = (celsius) => {
    switch (globalUnits.temperature) {
      case 'K': return (celsius + 273.15).toFixed(1);
      case 'F': return ((celsius * 9/5) + 32).toFixed(1);
      default: return celsius.toFixed(1);
    }
  };

  const convertPressure = (psi) => {
    if (psi === 0) return 'N/A';
    switch (globalUnits.pressure) {
      case 'Bar': return (psi * 0.0689476).toFixed(1);
      case 'MPa': return (psi * 0.00689476).toFixed(2);
      default: return psi.toFixed(0);
    }
  };

  const getUnitLabel = (type) => {
    switch (type) {
      case 'temperature': return globalUnits.temperature;
      case 'pressure': return globalUnits.pressure;
      default: return '';
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={sectionTitleClass}>Special Model Twin Viewport</h2>
          <p className={`${sectionSubtitleClass} mt-1`}>WebGL digital twin with Verge3D integration readiness</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all ${
              audioEnabled 
                ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300' 
                : 'border-white/5 bg-white/5 text-slate-400'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            {audioEnabled ? 'Audio On' : 'Audio Off'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* WebGL Canvas Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`lg:col-span-3 overflow-hidden ${panelClass}`}
        >
          <div className="relative flex aspect-video items-center justify-center bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_45%),linear-gradient(135deg,#020617,#09090b)]">
            {/* Placeholder Content */}
            <div className="text-center">
              <Box className="mx-auto mb-4 h-16 w-16 animate-pulse text-blue-400" />
              <div className="mb-2 font-mono text-sm text-blue-300">
                VERGE3D IFRAME RUNTIME PREPARED
              </div>
              <div className="text-xs text-slate-500">
                WAITING FOR PIPELINE INJECTION (landing_gear.html)
              </div>
            </div>

            {/* Spatial Feature Indicators */}
            {spatialFeatures.xrayMode && (
              <div className="absolute right-4 top-4 rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                X-Ray Mode Active
              </div>
            )}
            {spatialFeatures.heatmap && (
              <div className="absolute right-4 top-4 mt-8 rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs text-amber-300">
                Heatmap Active
              </div>
            )}
          </div>

          {/* Exploded View Slider */}
          <div className="border-t border-white/5 p-4">
            <div className="flex items-center gap-4">
              <UnfoldHorizontal className="w-5 h-5 text-slate-400" />
              <div className="flex-1">
                <label className="mb-2 block text-xs text-slate-400">
                  Exploded View Disassembly: {explodedValue}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={explodedValue}
                  onChange={(e) => setExplodedValue(parseInt(e.target.value))}
                  disabled={!spatialFeatures.explodedView}
                  className={`w-full h-2 appearance-none rounded-lg cursor-pointer ${
                    spatialFeatures.explodedView ? 'accent-blue-500 bg-zinc-800' : 'bg-zinc-900 cursor-not-allowed'
                  }`}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Component Telemetry Overlays */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className={`${panelClass} p-4`}>
            <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-100">
              <Activity className="w-4 h-4 text-blue-400" />
              Component Telemetry
            </h3>
            <div className="space-y-3">
              {componentTelemetry.map((comp, idx) => (
                <div key={idx} className="rounded-lg border border-white/5 bg-black/20 p-3">
                  <div className="mb-2 text-xs font-medium text-slate-100">{comp.name}</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-slate-500">Temp</div>
                      <div className="text-blue-300">{convertTemp(comp.temperature)}°{getUnitLabel('temperature')}</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Pressure</div>
                      <div className="text-blue-400">{convertPressure(comp.pressure)} {getUnitLabel('pressure')}</div>
                    </div>
                    <div>
                      <div className="text-slate-500">LVDT</div>
                      <div className="text-amber-300">{comp.lvdtCrack} mm</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Strain</div>
                      <div className="text-emerald-300">{comp.strain} μɛ</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Spatial Feature Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${panelClass} p-6`}
      >
        <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-100">
          <Eye className="w-5 h-5 text-blue-400" />
          Spatial Feature Presentation Controls
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <button
            onClick={() => toggleFeature('xrayMode')}
            className={`rounded-lg border p-4 transition-all ${
              spatialFeatures.xrayMode
                ? 'border-blue-500/20 bg-blue-500/10 text-blue-300'
                : 'border-white/5 bg-black/20 text-slate-400 hover:border-white/10'
            }`}
          >
            <Eye className="w-5 h-5 mx-auto mb-2" />
            <div className="text-xs text-center">X-Ray / Wireframe</div>
          </button>

          <button
            onClick={() => toggleFeature('heatmap')}
            className={`rounded-lg border p-4 transition-all ${
              spatialFeatures.heatmap
                ? 'border-amber-500/20 bg-amber-500/10 text-amber-300'
                : 'border-white/5 bg-black/20 text-slate-400 hover:border-white/10'
            }`}
          >
            <Flame className="w-5 h-5 mx-auto mb-2" />
            <div className="text-xs text-center">Vertex Heatmap</div>
          </button>

          <button
            onClick={() => toggleFeature('callouts')}
            className={`rounded-lg border p-4 transition-all ${
              spatialFeatures.callouts
                ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300'
                : 'border-white/5 bg-black/20 text-slate-400 hover:border-white/10'
            }`}
          >
            <MapPin className="w-5 h-5 mx-auto mb-2" />
            <div className="text-xs text-center">Spatial Callouts</div>
          </button>

          <button
            onClick={() => toggleFeature('explodedView')}
            className={`rounded-lg border p-4 transition-all ${
              spatialFeatures.explodedView
                ? 'border-blue-500/20 bg-blue-500/10 text-blue-300'
                : 'border-white/5 bg-black/20 text-slate-400 hover:border-white/10'
            }`}
          >
            <UnfoldHorizontal className="w-5 h-5 mx-auto mb-2" />
            <div className="text-xs text-center">Exploded View</div>
          </button>

            <div className="rounded-lg border border-white/5 bg-black/20 p-4">
            <Camera className="w-5 h-5 mx-auto mb-2 text-slate-400" />
            <select
              value={cameraView}
              onChange={(e) => setCameraView(e.target.value)}
                className="w-full bg-transparent text-center text-xs text-slate-400 focus:outline-none"
            >
              <option value="hangar">Hangar View</option>
              <option value="lab">Test Laboratory</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Procedural Acoustic Feedback */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${panelClass} p-6`}
      >
        <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-100">
          <Volume2 className="w-5 h-5 text-blue-400" />
          Procedural Acoustic Feedback Engine
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg border border-white/5 bg-black/20 p-4">
            <div className="mb-1 text-xs text-slate-500">Hydraulic Pressure</div>
            <div className="text-sm text-slate-100">Low Hum Active</div>
          </div>
          <div className="rounded-lg border border-white/5 bg-black/20 p-4">
            <div className="mb-1 text-xs text-slate-500">Mechanical Latch</div>
            <div className="text-sm text-slate-100">Metallic Snap Ready</div>
          </div>
          <div className="rounded-lg border border-white/5 bg-black/20 p-4">
            <div className="mb-1 text-xs text-slate-500">Tire Spin-Up</div>
            <div className="text-sm text-slate-100">Deceleration Track</div>
          </div>
          <div className="rounded-lg border border-white/5 bg-black/20 p-4">
            <div className="mb-1 text-xs text-slate-500">System Status</div>
            <div className={`text-sm ${audioEnabled ? 'text-emerald-300' : 'text-slate-500'}`}>
              {audioEnabled ? 'Audio Output Active' : 'Muted'}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TwinTab;
