import React from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { TrendingUp, MapPin, Zap, Server, AlertTriangle } from 'lucide-react';
import { getInsight } from './Recommendations';

const ChartContainer = ({ chartKey, chartData }) => {
  const insight = getInsight(chartKey);
  const COLORS = ['#4f46e5', '#7c3aed', '#db2777', '#ea580c', '#ca8a04', '#0891b2', '#059669', '#dc2626'];

  const formatTimestamp = (timestamp) => {
    const date = new Date(parseFloat(timestamp) * 1000);
    return date.toLocaleDateString('es-MX', { month: 'short', day: 'numeric' });
  };

  const formatValue = (value) => {
    if (typeof value === 'string') return value;
    if (value >= 1e9) return (value / 1e9).toFixed(1) + 'B';
    if (value >= 1e6) return (value / 1e6).toFixed(1) + 'M';
    if (value >= 1e3) return (value / 1e3).toFixed(1) + 'K';
    return value.toFixed(2);
  };

  const isTrendChart = chartKey.includes('trend') || chartKey.includes('bandwidth');
  const isCpuMemory = chartKey.includes('cpu') || chartKey.includes('memory');
  const isDeviceMetric = chartKey.includes('by_device') || chartKey.includes('device');
  const isInterfaceMetric = chartKey.includes('interface') || chartKey.includes('port');
  const isAlertChart = chartKey.includes('fault') || chartKey.includes('down') || chartKey.includes('alert');

  const processedData = chartData.map(item => ({
    ...item,
    displayLabel: chartKey === 'bandwidth_trend' ? formatTimestamp(item.label) : item.label,
    displayValue: formatValue(item.value)
  }));

  const values = processedData.map(d => typeof d.value === 'number' ? d.value : 0).filter(v => !isNaN(v));
  const maxValue = values.length > 0 ? Math.max(...values) : 0;
  const minValue = values.length > 0 ? Math.min(...values) : 0;
  const avgValue = values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0;
  const totalValue = values.length > 0 ? values.reduce((a, b) => a + b, 0) : 0;

  const getChartIcon = () => {
    if (isTrendChart) return <TrendingUp className="text-indigo-600" size={22} />;
    if (isDeviceMetric) return <Server className="text-indigo-600" size={22} />;
    if (isAlertChart) return <AlertTriangle className="text-red-600" size={22} />;
    if (isInterfaceMetric) return <MapPin className="text-indigo-600" size={22} />;
    return <Zap className="text-indigo-600" size={22} />;
  };

  // Componente personalizado para la leyenda de Pie Chart
  const renderPieChartLegend = () => {
    return (
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        {processedData.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-sm" 
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            ></div>
            <span className="text-slate-700">
              {entry.displayLabel}: <span className="font-semibold">{entry.displayValue}</span>
            </span>
          </div>
        ))}
      </div>
    );
  };

  // Componente para leyenda de Barras/Líneas
  const renderSimpleLegend = () => {
    return (
      <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
        <p className="text-xs font-semibold text-slate-900 mb-2 uppercase tracking-wide">Leyenda:</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {processedData.slice(0, 10).map((entry, index) => (
            <div key={index} className="text-xs text-slate-700">
              <span className="font-semibold">{entry.displayLabel}:</span> {entry.displayValue}
            </div>
          ))}
          {processedData.length > 10 && (
            <div className="text-xs text-slate-500 italic">
              +{processedData.length - 10} más...
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
      {/* HEADER */}
      <div className="mb-6 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3 mb-2">
          {getChartIcon()}
          <h3 className="text-xl font-bold text-slate-900">{insight.title}</h3>
        </div>
        <p className="text-sm text-slate-600">{insight.desc}</p>
      </div>

      {/* CONTENEDOR DE GRÁFICA Y LEYENDA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* GRÁFICA */}
        <div className="lg:col-span-2">
          {isTrendChart ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={processedData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="displayLabel"
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                  tickFormatter={formatValue}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => formatValue(value)}
                  labelFormatter={(label) => `${label}`}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  dot={{ fill: '#4f46e5', r: 4 }}
                  activeDot={{ r: 6 }}
                  isAnimationActive={true}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : isCpuMemory || isDeviceMetric ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={processedData}
                margin={{ top: 5, right: 30, left: 0, bottom: 80 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="displayLabel"
                  stroke="#64748b"
                  style={{ fontSize: '11px' }}
                  angle={-45}
                  textAnchor="end"
                  height={100}
                />
                <YAxis
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                  tickFormatter={formatValue}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => formatValue(value)}
                />
                <Bar
                  dataKey="value"
                  fill={isCpuMemory ? '#f59e0b' : '#4f46e5'}
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : isInterfaceMetric ? (
            <ResponsiveContainer width="100%" height={Math.max(300, processedData.length * 50)}>
              <BarChart
                data={processedData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 200, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" stroke="#64748b" style={{ fontSize: '12px' }} />
                <YAxis
                  dataKey="displayLabel"
                  type="category"
                  stroke="#64748b"
                  style={{ fontSize: '11px' }}
                  width={190}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => formatValue(value)}
                />
                <Bar dataKey="value" fill="#06b6d4" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : isAlertChart ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={processedData} margin={{ top: 5, right: 30, left: 0, bottom: 80 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="displayLabel"
                  stroke="#64748b"
                  style={{ fontSize: '11px' }}
                  angle={-45}
                  textAnchor="end"
                  height={100}
                />
                <YAxis stroke="#64748b" style={{ fontSize: '12px' }} tickFormatter={formatValue} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #ef4444',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => formatValue(value)}
                />
                <Bar dataKey="value" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : processedData.length <= 5 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={processedData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {processedData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatValue(value)}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={processedData}
                margin={{ top: 5, right: 30, left: 0, bottom: 80 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="displayLabel"
                  stroke="#64748b"
                  style={{ fontSize: '11px' }}
                  angle={-45}
                  textAnchor="end"
                  height={100}
                />
                <YAxis stroke="#64748b" style={{ fontSize: '12px' }} tickFormatter={formatValue} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => formatValue(value)}
                />
                <Bar dataKey="value" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* LEYENDA Y DATOS */}
        <div className="lg:col-span-1">
          {processedData.length <= 5 ? renderPieChartLegend() : renderSimpleLegend()}
          
          {/* DATOS CLAVE */}
          <div className="mt-6 space-y-3">
            <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
              <p className="text-xs text-indigo-600 font-semibold uppercase">Total</p>
              <p className="text-xl font-bold text-indigo-900">{formatValue(totalValue)}</p>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <p className="text-xs text-amber-600 font-semibold uppercase">Promedio</p>
              <p className="text-xl font-bold text-amber-900">{formatValue(avgValue)}</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg border border-red-200">
              <p className="text-xs text-red-600 font-semibold uppercase">Máximo</p>
              <p className="text-xl font-bold text-red-900">{formatValue(maxValue)}</p>
            </div>
            {minValue > 0 && (
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-xs text-green-600 font-semibold uppercase">Mínimo</p>
                <p className="text-xl font-bold text-green-900">{formatValue(minValue)}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* INFORMACIÓN CONTEXTUAL */}
      <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 mb-6">
        <p className="text-sm text-slate-700 mb-3">
          <span className="font-semibold text-slate-900">¿Qué significa?</span> {insight.meaning}
        </p>
        <p className="text-sm text-slate-700">
          <span className="font-semibold text-slate-900">Recomendación:</span> {insight.suggestion}
        </p>
      </div>

      {/* ANÁLISIS CONTEXTUAL */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-xs font-semibold text-blue-900 mb-2">PESO DE IMPORTANCIA:</p>
        {isAlertChart ? (
          <p className="text-sm text-blue-800">
             <span className="font-semibold">CRÍTICO:</span> Esta métrica requiere atención inmediata. Los valores mostrados indican posibles problemas de seguridad o disponibilidad.
          </p>
        ) : isCpuMemory ? (
          <p className="text-sm text-blue-800">
             <span className="font-semibold">ALTO:</span> Monitoree estos valores regularmente. Valores por encima del 80% pueden afectar el rendimiento.
          </p>
        ) : isDeviceMetric ? (
          <p className="text-sm text-blue-800">
             <span className="font-semibold">MEDIO:</span> Información de capacidad y distribución. Útil para planificación de recursos.
          </p>
        ) : (
          <p className="text-sm text-blue-800">
             <span className="font-semibold">BAJO-MEDIO:</span> Información complementaria para análisis de tendencias.
          </p>
        )}
      </div>
    </div>
  );
};

export default ChartContainer;