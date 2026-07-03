import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FlaskConical, 
  Calculator, 
  Settings as SettingsIcon,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { panelClass, sectionTitleClass, sectionSubtitleClass, inputClass, selectClass } from '../infrahive-ui';

const SimulationTab = () => {
  const [selectedComponents, setSelectedComponents] = useState([]);
  const [localUnits, setLocalUnits] = useState({
    stress: 'MPa',
    force: 'kN'
  });

  const [componentValues, setComponentValues] = useState({
    tireAxle: { verticalLoad: 50, brakeTemp: 200 },
    torqueLink: { torsionalTorque: 15, vibrationFlutter: 120 },
    strutCasing: { hydraulicPressure: 3000, strainGauge: 250 }
  });

  const components = [
    { id: 'tireAxle', name: 'Tire & Axle Assembly', icon: '🔧' },
    { id: 'torqueLink', name: 'Torque Link / Scissors Assembly ("V" Part)', icon: '⚡' },
    { id: 'strutCasing', name: 'Main Shock Strut Cylinder Casing', icon: '🛡️' }
  ];

  const toggleComponent = (id) => {
    setSelectedComponents(prev => 
      prev.includes(id) 
        ? prev.filter(c => c !== id)
        : [...prev, id]
    );
  };

  const handleValueChange = (component, param, value) => {
    setComponentValues(prev => ({
      ...prev,
      [component]: { ...prev[component], [param]: parseFloat(value) }
    }));
  };

  const calculateStress = () => {
    let totalStress = 0;
    
    if (selectedComponents.includes('tireAxle')) {
      totalStress += (componentValues.tireAxle.verticalLoad * 2) + (componentValues.tireAxle.brakeTemp * 0.1);
    }
    if (selectedComponents.includes('torqueLink')) {
      totalStress += (componentValues.torqueLink.torsionalTorque * 15) + (componentValues.torqueLink.vibrationFlutter * 0.5);
    }
    if (selectedComponents.includes('strutCasing')) {
      totalStress += (componentValues.strutCasing.hydraulicPressure * 0.05) + (componentValues.strutCasing.strainGauge * 0.8);
    }

    return totalStress;
  };

  const getStressInUnit = (mpa) => {
    switch (localUnits.stress) {
      case 'Bar': return (mpa * 10).toFixed(1);
      case 'PSI': return (mpa * 145.038).toFixed(0);
      default: return mpa.toFixed(2);
    }
  };

  const getWarningLevel = (stress) => {
    if (stress >= 750) return { level: 'CRITICAL', color: 'red', message: 'CRITICAL PIN SHEAR FAILURE' };
    if (stress >= 450) return { level: 'WARNING', color: 'orange', message: 'METALLIC PLASTIC DEFORMATION' };
    return { level: 'NOMINAL', color: 'green', message: 'Within safe operating limits' };
  };

  const currentStress = calculateStress();
  const warning = getWarningLevel(currentStress);

  const convertForce = (kn) => {
    switch (localUnits.force) {
      case 'N': return (kn * 1000).toFixed(0);
      case 'lbs': return (kn * 224.809).toFixed(0);
      default: return kn.toFixed(1);
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={sectionTitleClass}>Visual Physics Simulation Engine</h2>
          <p className={`${sectionSubtitleClass} mt-1`}>ANSYS-style workbench with a multi-physics solver surface</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200">
          <Calculator className="w-5 h-5 text-blue-400" />
          <span>Real-time solver active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Component Selection Grid */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <FlaskConical className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-slate-100">Boundary Node Selection</h3>
          </div>
          <div className="space-y-2">
            {components.map(comp => (
              <button
                key={comp.id}
                onClick={() => toggleComponent(comp.id)}
                className={`w-full rounded-lg border p-4 text-left transition-all ${
                  selectedComponents.includes(comp.id)
                    ? 'border-blue-500/30 bg-blue-500/10 shadow-lg shadow-blue-500/10'
                    : 'border-white/5 bg-black/20 hover:border-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{comp.icon}</span>
                  <div>
                    <div className="text-sm font-medium text-slate-100">{comp.name}</div>
                    <div className="text-xs text-slate-500">
                      {selectedComponents.includes(comp.id) ? 'Selected' : 'Click to select'}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Component Parameters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <SettingsIcon className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-slate-100">Load Parameters</h3>
          </div>
          
          {selectedComponents.length === 0 ? (
            <div className="py-8 text-center text-slate-500">
              Select components to configure parameters
            </div>
          ) : (
            <div className="space-y-4">
              {selectedComponents.includes('tireAxle') && (
                <div className="space-y-3 rounded-lg border border-white/5 bg-black/20 p-4">
                  <div className="text-xs font-medium text-blue-300">Tire & Axle Assembly</div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">
                      Static Vertical Load ({localUnits.force})
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={componentValues.tireAxle.verticalLoad}
                      onChange={(e) => handleValueChange('tireAxle', 'verticalLoad', e.target.value)}
                      className="w-full h-2 cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-blue-500"
                    />
                    <div className="mt-1 text-sm text-slate-100">{convertForce(componentValues.tireAxle.verticalLoad)} {localUnits.force}</div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">Kinetic Brake Temp (°C)</label>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={componentValues.tireAxle.brakeTemp}
                      onChange={(e) => handleValueChange('tireAxle', 'brakeTemp', e.target.value)}
                      className="w-full h-2 cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-amber-500"
                    />
                    <div className="mt-1 text-sm text-slate-100">{componentValues.tireAxle.brakeTemp} °C</div>
                  </div>
                </div>
              )}

              {selectedComponents.includes('torqueLink') && (
                <div className="space-y-3 rounded-lg border border-white/5 bg-black/20 p-4">
                  <div className="text-xs font-medium text-amber-300">Torque Link / Scissors Assembly</div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">
                      Torsional Ground Torque ({localUnits.force}·m)
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={componentValues.torqueLink.torsionalTorque}
                      onChange={(e) => handleValueChange('torqueLink', 'torsionalTorque', e.target.value)}
                      className="w-full h-2 cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-amber-500"
                    />
                    <div className="mt-1 text-sm text-slate-100">{convertForce(componentValues.torqueLink.torsionalTorque)} {localUnits.force}·m</div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">Vibration Flutter (Hz)</label>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={componentValues.torqueLink.vibrationFlutter}
                      onChange={(e) => handleValueChange('torqueLink', 'vibrationFlutter', e.target.value)}
                      className="w-full h-2 cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-blue-500"
                    />
                    <div className="mt-1 text-sm text-slate-100">{componentValues.torqueLink.vibrationFlutter} Hz</div>
                  </div>
                </div>
              )}

              {selectedComponents.includes('strutCasing') && (
                <div className="space-y-3 rounded-lg border border-white/5 bg-black/20 p-4">
                  <div className="text-xs font-medium text-emerald-300">Main Shock Strut Cylinder Casing</div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">Hydraulic Pressure (PSI)</label>
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      value={componentValues.strutCasing.hydraulicPressure}
                      onChange={(e) => handleValueChange('strutCasing', 'hydraulicPressure', e.target.value)}
                      className="w-full h-2 cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-emerald-500"
                    />
                    <div className="mt-1 text-sm text-slate-100">{componentValues.strutCasing.hydraulicPressure} PSI</div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">Strain Gauge Load (μɛ)</label>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={componentValues.strutCasing.strainGauge}
                      onChange={(e) => handleValueChange('strutCasing', 'strainGauge', e.target.value)}
                      className="w-full h-2 cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-blue-500"
                    />
                    <div className="mt-1 text-sm text-slate-100">{componentValues.strutCasing.strainGauge} μɛ</div>
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Real-Time Solver */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`${panelClass} p-6`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Calculator className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-slate-100">Real-Time Solver</h3>
          </div>
          
          <div className="space-y-4">
            {/* Stress Display */}
            <div className="rounded-lg border border-white/5 bg-black/20 p-4">
              <div className="mb-2 text-xs text-slate-500">Calculated Structural Stress</div>
              <div className="mb-2 text-4xl font-semibold text-slate-100">
                {getStressInUnit(currentStress)} {localUnits.stress}
              </div>
              <div className={`flex items-center gap-2 ${
                warning.level === 'CRITICAL' ? 'text-red-400' :
                warning.level === 'WARNING' ? 'text-orange-400' : 'text-green-400'
              }`}>
                {warning.level === 'CRITICAL' ? <XCircle className="w-5 h-5" /> :
                 warning.level === 'WARNING' ? <AlertTriangle className="w-5 h-5" /> :
                 <CheckCircle className="w-5 h-5" />}
                <span className="font-medium">{warning.level}</span>
              </div>
            </div>

            {/* Warning Message */}
              <div className={`rounded-lg border p-4 ${
              warning.level === 'CRITICAL' ? 'border-red-500/20 bg-red-500/10' :
              warning.level === 'WARNING' ? 'border-amber-500/20 bg-amber-500/10' :
              'border-emerald-500/20 bg-emerald-500/10'
            }`}>
              <div className={`text-sm ${warning.level === 'CRITICAL' ? 'text-red-400' :
                warning.level === 'WARNING' ? 'text-amber-400' : 'text-emerald-400'}`}>
                {warning.message}
              </div>
            </div>

            {/* Thresholds */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Yield Point (450 MPa)</span>
                <span className="text-amber-400">Warning Threshold</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Ultimate Strength (750 MPa)</span>
                <span className="text-red-400">Critical Failure</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Local Unit Customizer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${panelClass} p-6`}
      >
        <div className="flex items-center gap-2 mb-4">
          <SettingsIcon className="w-5 h-5 text-slate-400" />
          <h3 className="font-semibold text-slate-100">Local Unit Customizer</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="text-slate-400 text-xs mb-2 block">Stress Unit</label>
            <select
              value={localUnits.stress}
              onChange={(e) => setLocalUnits(prev => ({ ...prev, stress: e.target.value }))}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
            >
              <option value="MPa">MPa</option>
              <option value="Bar">Bar</option>
              <option value="PSI">PSI</option>
            </select>
          </div>
          <div>
            <label className="text-slate-400 text-xs mb-2 block">Force Unit</label>
            <select
              value={localUnits.force}
              onChange={(e) => setLocalUnits(prev => ({ ...prev, force: e.target.value }))}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
            >
              <option value="kN">kN</option>
              <option value="N">N</option>
              <option value="lbs">lbs</option>
            </select>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SimulationTab;
