import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Thermometer, 
  Gauge, 
  RotateCw, 
  AlertTriangle,
  TrendingUp,
  Zap,
  Droplets
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useApp } from '../../context/AppContext';
import { panelClass, innerPanelClass, sectionTitleClass, sectionSubtitleClass, metricValueClass } from '../infrahive-ui';

const TelemetryTab = () => {
  const { globalUnits } = useApp();
  const [telemetryData, setTelemetryData] = useState({
    actuatorDisplacement: [],
    hydraulicPressure: [],
    strainGauge: [],
    wheelRPM: { left: [], right: [] },
    pinShearStress: [],
    fluidTemperature: []
  });

  const [predictiveData, setPredictiveData] = useState({
    rul: 87,
    brakeTemp: 245,
    fluidLeakRisk: 'LOW',
    vibrationLevel: 'NORMAL'
  });

  // Generate real-time data
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const time = now.toLocaleTimeString();

      setTelemetryData(prev => ({
        actuatorDisplacement: [...prev.actuatorDisplacement.slice(-19), { time, value: Math.random() * 20 }],
        hydraulicPressure: [...prev.hydraulicPressure.slice(-19), { time, value: 3000 + Math.random() * 200 - 100 }],
        strainGauge: [...prev.strainGauge.slice(-19), { time, torqueLink: Math.random() * 500, strutHousing: Math.random() * 400 }],
        wheelRPM: {
          left: [...prev.wheelRPM.left.slice(-19), { time, value: Math.random() * 1200 }],
          right: [...prev.wheelRPM.right.slice(-19), { time, value: Math.random() * 1200 }]
        },
        pinShearStress: [...prev.pinShearStress.slice(-19), { time, value: Math.random() * 300 }],
        fluidTemperature: [...prev.fluidTemperature.slice(-19), { time, value: 60 + Math.random() * 20 }]
      }));

      setPredictiveData(prev => ({
        rul: Math.max(0, prev.rul - (Math.random() * 0.1)),
        brakeTemp: 200 + Math.random() * 100,
        fluidLeakRisk: Math.random() > 0.9 ? 'MEDIUM' : 'LOW',
        vibrationLevel: Math.random() > 0.95 ? 'ELEVATED' : 'NORMAL'
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const convertTemp = (celsius) => {
    switch (globalUnits.temperature) {
      case 'K': return (celsius + 273.15).toFixed(1);
      case 'F': return ((celsius * 9/5) + 32).toFixed(1);
      default: return celsius.toFixed(1);
    }
  };

  const convertPressure = (psi) => {
    switch (globalUnits.pressure) {
      case 'Bar': return (psi * 0.0689476).toFixed(1);
      case 'MPa': return (psi * 0.00689476).toFixed(2);
      default: return psi.toFixed(0);
    }
  };

  const convertDistance = (mm) => {
    switch (globalUnits.distance) {
      case 'cm': return (mm / 10).toFixed(2);
      case 'in': return (mm / 25.4).toFixed(3);
      default: return mm.toFixed(2);
    }
  };

  const getUnitLabel = (type) => {
    switch (type) {
      case 'temperature': return globalUnits.temperature;
      case 'pressure': return globalUnits.pressure;
      case 'distance': return globalUnits.distance;
      default: return '';
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={sectionTitleClass}>Primary Telemetry Overview</h2>
          <p className={`${sectionSubtitleClass} mt-1`}>Real-time sensor fusion and predictive maintenance metrics</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/15 bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-300">
          <Activity className="h-4 w-4 animate-pulse" />
          <span>Live data stream</span>
        </div>
      </div>

      {/* Real-Time Telemetry Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {/* Actuator Linear Displacement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${panelClass} p-4`}
        >
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-medium text-slate-100">Actuator Displacement</h3>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={telemetryData.actuatorDisplacement}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="time" stroke="#71717a" fontSize={10} />
              <YAxis stroke="#71717a" fontSize={10} domain={[0, 20]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                labelStyle={{ color: '#cbd5e1' }}
              />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-2 text-xs text-slate-400">
            Current: {convertDistance(telemetryData.actuatorDisplacement[telemetryData.actuatorDisplacement.length - 1]?.value || 0)} {getUnitLabel('distance')}
          </div>
        </motion.div>

        {/* Hydraulic Pressure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`${panelClass} p-4`}
        >
          <div className="flex items-center gap-2 mb-3">
            <Droplets className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-medium text-slate-100">Hydraulic Pressure</h3>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={telemetryData.hydraulicPressure}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="time" stroke="#71717a" fontSize={10} />
              <YAxis stroke="#71717a" fontSize={10} domain={[2800, 3200]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                labelStyle={{ color: '#cbd5e1' }}
              />
              <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.22} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-2 text-xs text-slate-400">
            Nominal: {convertPressure(3000)} {getUnitLabel('pressure')}
          </div>
        </motion.div>

        {/* Strain Gauge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`${panelClass} p-4`}
        >
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-medium text-slate-100">Strain Gauge (μɛ)</h3>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={telemetryData.strainGauge}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="time" stroke="#71717a" fontSize={10} />
              <YAxis stroke="#71717a" fontSize={10} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                labelStyle={{ color: '#cbd5e1' }}
              />
              <Line type="monotone" dataKey="torqueLink" stroke="#f59e0b" strokeWidth={2} dot={false} name="Torque Link" />
              <Line type="monotone" dataKey="strutHousing" stroke="#22c55e" strokeWidth={2} dot={false} name="Strut Housing" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-2 text-xs text-slate-400">
            Torque Link | Strut Housing
          </div>
        </motion.div>

        {/* Wheel RPM */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`${panelClass} p-4`}
        >
          <div className="flex items-center gap-2 mb-3">
            <RotateCw className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-medium text-slate-100">Wheel RPM</h3>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={telemetryData.wheelRPM.left}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="time" stroke="#71717a" fontSize={10} />
              <YAxis stroke="#71717a" fontSize={10} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                labelStyle={{ color: '#cbd5e1' }}
              />
              <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2} dot={false} name="Left Wheel" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-2 text-xs text-slate-400">
            Left: {telemetryData.wheelRPM.left[telemetryData.wheelRPM.left.length - 1]?.value?.toFixed(0) || 0} RPM
          </div>
        </motion.div>

        {/* Pin Shear Stress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`${panelClass} p-4`}
        >
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-medium text-slate-100">Pin Shear Stress</h3>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={telemetryData.pinShearStress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="time" stroke="#71717a" fontSize={10} />
              <YAxis stroke="#71717a" fontSize={10} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                labelStyle={{ color: '#cbd5e1' }}
              />
              <Area type="monotone" dataKey="value" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.22} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-2 text-xs text-slate-400">
            Upper Pivot Hinge
          </div>
        </motion.div>

        {/* Fluid Temperature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className={`${panelClass} p-4`}
        >
          <div className="flex items-center gap-2 mb-3">
            <Thermometer className="w-5 h-5 text-rose-400" />
            <h3 className="text-sm font-medium text-slate-100">Fluid Temperature</h3>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={telemetryData.fluidTemperature}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="time" stroke="#71717a" fontSize={10} />
              <YAxis stroke="#71717a" fontSize={10} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                labelStyle={{ color: '#cbd5e1' }}
              />
              <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-2 text-xs text-slate-400">
            {convertTemp(telemetryData.fluidTemperature[telemetryData.fluidTemperature.length - 1]?.value || 0)} {getUnitLabel('temperature')}
          </div>
        </motion.div>
      </div>

      {/* Predictive Maintenance Panel */}
      <div>
          <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-400" />
          Predictive Maintenance & AI Analysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* RUL Forecast */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`${panelClass} p-4`}
          >
            <div className="text-slate-400 text-xs mb-1">Remaining Useful Life</div>
            <div className={metricValueClass}>{predictiveData.rul.toFixed(1)}%</div>
            <div className="w-full rounded-full h-2 bg-zinc-800">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 transition-all"
                style={{ width: `${predictiveData.rul}%` }}
              />
            </div>
            <div className="text-xs text-slate-500 mt-2">Fatigue-based forecast</div>
          </motion.div>

          {/* Brake Disc Thermal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className={`${panelClass} p-4`}
          >
            <div className="text-slate-400 text-xs mb-1">Brake Disc Temperature</div>
            <div className={metricValueClass}>
              {convertTemp(predictiveData.brakeTemp)}°{getUnitLabel('temperature')}
            </div>
            <div className={`text-xs ${predictiveData.brakeTemp > 300 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {predictiveData.brakeTemp > 300 ? 'ELEVATED' : 'NOMINAL'}
            </div>
            <div className="text-xs text-slate-500 mt-2">Kinetic dissipation model</div>
          </motion.div>

          {/* Fluid Leak Detection */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className={`${panelClass} p-4`}
          >
            <div className="text-slate-400 text-xs mb-1">Fluid Leak Risk</div>
            <div className={`text-3xl font-semibold mb-2 ${predictiveData.fluidLeakRisk === 'LOW' ? 'text-emerald-400' : 'text-amber-400'}`}>
              {predictiveData.fluidLeakRisk}
            </div>
            <div className="text-xs text-slate-500">Valve-speed analysis</div>
          </motion.div>

          {/* Vibration Threshold */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className={`${panelClass} p-4`}
          >
            <div className="text-slate-400 text-xs mb-1">Vibration Level</div>
            <div className={`text-3xl font-semibold mb-2 ${predictiveData.vibrationLevel === 'NORMAL' ? 'text-emerald-400' : 'text-amber-400'}`}>
              {predictiveData.vibrationLevel}
            </div>
            <div className="text-xs text-slate-500">Resonance monitoring</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TelemetryTab;
