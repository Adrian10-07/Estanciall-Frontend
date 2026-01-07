import React from 'react';
import { Activity, Shield, Users, Database } from 'lucide-react';

const MetricCard = ({ title, value, unit }) => {
  // Asignar un icono según el título para dar contexto visual
  const getIcon = (label) => {
    const lower = label.toLowerCase();
    if (lower.includes('usuario')) return <Users className="text-blue-500" />;
    if (lower.includes('amenaza') || lower.includes('critica')) return <Shield className="text-red-500" />;
    if (lower.includes('conex')) return <Activity className="text-emerald-500" />;
    return <Database className="text-slate-500" />;
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
      <div className="p-3 bg-slate-50 rounded-xl">
        {getIcon(title)}
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-black text-slate-800">{value}</span>
          {unit && <span className="text-sm font-medium text-slate-400">{unit}</span>}
        </div>
      </div>
    </div>
  );
};

export default MetricCard;