import React from 'react';
import { AlertCircle, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';

const ExecutiveSummary = ({ data, fileType }) => {
  // Determinar el nivel de riesgo general basado en las métricas
  const determineRiskLevel = () => {
    if (!data.summary_metrics) return { level: 'NEUTRAL', color: 'slate', icon: 'neutral' };

    let criticalCount = 0;
    let warningCount = 0;

    data.summary_metrics.forEach(metric => {
      const title = metric.title.toLowerCase();
      const value = metric.value;

      // CPU alto
      if (title.includes('cpu') && typeof value === 'number' && value > 80) criticalCount++;
      if (title.includes('cpu') && typeof value === 'number' && value > 60) warningCount++;

      // Memoria alta
      if (title.includes('memoria') && typeof value === 'number' && value > 85) criticalCount++;
      if (title.includes('memoria') && typeof value === 'number' && value > 75) warningCount++;

      // Fallos
      if (title.includes('fallo') && typeof value === 'number' && value > 10) criticalCount++;
      if (title.includes('fallo') && typeof value === 'number' && value > 5) warningCount++;

      // Interfaces caídas
      if (title.includes('down') && typeof value === 'number' && value > 20) criticalCount++;
      if (title.includes('down') && typeof value === 'number' && value > 10) warningCount++;
    });

    if (criticalCount > 0) {
      return { level: 'CRÍTICO', color: 'red', icon: 'alert' };
    } else if (warningCount > 0) {
      return { level: 'ADVERTENCIA', color: 'amber', icon: 'warning' };
    } else {
      return { level: 'NORMAL', color: 'green', icon: 'check' };
    }
  };

  const riskAssessment = determineRiskLevel();

  const riskConfig = {
    CRÍTICO: {
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-900',
      labelColor: 'text-red-700',
      weight: ' CRÍTICO - ACCIÓN INMEDIATA REQUERIDA',
      description: 'Se han detectado problemas graves que requieren atención inmediata. Revise las métricas detalladas e implemente soluciones de urgencia.'
    },
    ADVERTENCIA: {
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      textColor: 'text-amber-900',
      labelColor: 'text-amber-700',
      weight: ' ADVERTENCIA - MONITOREO REQUERIDO',
      description: 'Se han detectado valores que se acercan a límites críticos. Implemente monitoreo activo y planes preventivos.'
    },
    NORMAL: {
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-900',
      labelColor: 'text-green-700',
      weight: ' NORMAL - OPERATIVO',
      description: 'Los sistemas operan dentro de los parámetros normales. Continúe con monitoreo rutinario.'
    }
  };

  const config = riskConfig[riskAssessment.level];

  return (
    <div className="space-y-6">
      {/* TARJETA DE ESTADO GENERAL */}
      <div className={`${config.bgColor} border-2 ${config.borderColor} rounded-lg p-6`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {riskAssessment.level === 'CRÍTICO' && <AlertCircle className={config.labelColor} size={28} />}
            {riskAssessment.level === 'ADVERTENCIA' && <AlertTriangle className={config.labelColor} size={28} />}
            {riskAssessment.level === 'NORMAL' && <CheckCircle className={config.labelColor} size={28} />}
            <div>
              <h2 className={`text-2xl font-black ${config.textColor}`}>{riskAssessment.level}</h2>
              <p className={`text-sm ${config.labelColor} font-semibold`}>{fileType}</p>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-xs font-semibold ${config.labelColor} uppercase tracking-widest mb-1`}>Generado</p>
            <p className={`text-lg font-bold ${config.textColor}`}>{new Date().toLocaleDateString('es-MX')}</p>
          </div>
        </div>

        <div className={`border-t-2 ${config.borderColor} pt-4 mt-4`}>
          <p className={`font-bold ${config.labelColor} mb-2`}>{config.weight}</p>
          <p className={`text-sm ${config.textColor} leading-relaxed`}>{config.description}</p>
        </div>
      </div>

      {/* TABLA DE RESUMEN DE MÉTRICAS CLAVE */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="bg-slate-900 px-6 py-3">
          <h3 className="text-white font-bold text-sm uppercase tracking-wide">Métricas Clave del Informe</h3>
        </div>
        
        <div className="divide-y">
          {data.summary_metrics.slice(0, 8).map((metric, idx) => {
            let importance = 'info';
            const title = metric.title.toLowerCase();
            const value = metric.value;

            // Asignar nivel de importancia
            if (title.includes('cpu') || title.includes('memoria') || title.includes('fallo')) {
              if (typeof value === 'number' && value > 70) importance = 'critical';
              else if (typeof value === 'number' && value > 50) importance = 'warning';
              else importance = 'info';
            }
            if (title.includes('down')) {
              if (typeof value === 'number' && value > 20) importance = 'critical';
              else if (typeof value === 'number' && value > 10) importance = 'warning';
            }

            const importanceConfig = {
              critical: 'bg-red-50 border-l-4 border-red-500',
              warning: 'bg-amber-50 border-l-4 border-amber-500',
              info: 'bg-blue-50 border-l-4 border-blue-500'
            };

            return (
              <div key={idx} className={`px-6 py-4 ${importanceConfig[importance]} flex justify-between items-center`}>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{metric.title}</p>
                  <p className="text-xs text-slate-600 mt-1">
                    {importance === 'critical' && ' Crítico'}
                    {importance === 'warning' && ' Advertencia'}
                    {importance === 'info' && ' Información'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-slate-900">{metric.value}</p>
                  {metric.unit && <p className="text-xs text-slate-600">{metric.unit}</p>}
                </div>
              </div>
            );
          })}
        </div>

        {data.summary_metrics.length > 8 && (
          <div className="px-6 py-3 bg-slate-100 text-center text-sm text-slate-700">
            + {data.summary_metrics.length - 8} métricas adicionales
          </div>
        )}
      </div>

      {/* LEYENDA DE PESOS */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-2xl font-black text-red-600 mb-1"></p>
          <p className="text-xs font-bold text-red-900 uppercase">CRÍTICO</p>
          <p className="text-xs text-red-700 mt-2">Requiere acción inmediata. Problema grave identificado.</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-2xl font-black text-amber-600 mb-1"></p>
          <p className="text-xs font-bold text-amber-900 uppercase">ADVERTENCIA</p>
          <p className="text-xs text-amber-700 mt-2">Requiere monitoreo. Tendencia anormal detectada.</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-2xl font-black text-green-600 mb-1"></p>
          <p className="text-xs font-bold text-green-900 uppercase">NORMAL</p>
          <p className="text-xs text-green-700 mt-2">Todo operativo. Continúe con monitoreo rutinario.</p>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveSummary;