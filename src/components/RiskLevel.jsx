import React from 'react';
import { ShieldAlert, ShieldCheck, ShieldOff } from 'lucide-react';

const RiskLevel = ({ metrics }) => {
  // Lógica simple: Buscar si hay "Amenazas Críticas" en las métricas
  const criticalMetric = metrics.find(m => 
    m.title.toLowerCase().includes('crítica') || 
    m.title.toLowerCase().includes('amenaza')
  );

  const value = criticalMetric ? criticalMetric.value : 0;

  // Definir nivel según el valor
  let status = { label: 'SEGURO', color: 'text-emerald-500', bg: 'bg-emerald-50', icon: <ShieldCheck />, desc: 'No se detectaron riesgos inmediatos.' };
  
  if (value > 0 && value < 10) {
    status = { label: 'PRECAUCIÓN', color: 'text-amber-500', bg: 'bg-amber-50', icon: <ShieldOff />, desc: 'Se detectaron algunas anomalías leves.' };
  } else if (value >= 10) {
    status = { label: 'PELIGRO', color: 'text-red-500', bg: 'bg-red-50', icon: <ShieldAlert />, desc: 'Acción inmediata requerida: Riesgos altos detectados.' };
  }

  return (
    <div className={`flex items-center gap-4 p-4 rounded-2xl border ${status.bg} border-opacity-50 mb-6`}>
      <div className={`p-3 rounded-full bg-white shadow-sm ${status.color}`}>
        {status.icon}
      </div>
      <div>
        <h2 className={`font-black text-xl ${status.color}`}>NIVEL DE RIESGO: {status.label}</h2>
        <p className="text-slate-600 text-sm">{status.desc}</p>
      </div>
    </div>
  );
};

export default RiskLevel;