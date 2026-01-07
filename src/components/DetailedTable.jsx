import React from 'react';
import { Database } from 'lucide-react';

const DetailedTable = ({ data }) => {
  if (!data || !data.headers || !data.rows || data.rows.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
      {/* HEADER */}
      <div className="mb-6 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3 mb-2">
          <Database className="text-indigo-600" size={22} />
          <h3 className="text-xl font-bold text-slate-900">Inventario Detallado</h3>
        </div>
        <p className="text-sm text-slate-600">Información técnica completa de todos los dispositivos monitoreados</p>
      </div>

      {/* TABLA RESPONSIVA */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {data.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-4 py-3 text-left font-semibold text-slate-900 whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className={`border-b border-slate-200 hover:bg-slate-50 transition-colors ${
                  rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                }`}
              >
                {data.headers.map((header, colIdx) => (
                  <td key={colIdx} className="px-4 py-3 text-slate-700">
                    {header === 'Device Name' ? (
                      <span className="font-semibold text-indigo-600">{row[header]}</span>
                    ) : header.includes('IP') || header.includes('Serial') ? (
                      <code className="bg-slate-100 px-2 py-1 rounded text-xs text-slate-800">
                        {row[header]?.trim()}
                      </code>
                    ) : (
                      row[header]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RESUMEN */}
      <div className="mt-6 pt-6 border-t border-slate-200">
        <p className="text-sm text-slate-600">
          <span className="font-semibold text-slate-900">Total de dispositivos:</span> {data.rows.length}
        </p>
      </div>
    </div>
  );
};

export default DetailedTable;