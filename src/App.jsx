import React, { useState } from 'react';
import { reportService } from './services/api';
import FileUpload from './components/FileUpload';
import MetricCard from './components/MetricCard';
import ChartContainer from './components/ChartContainer';
import RiskLevel from './components/RiskLevel';
import DetailedTable from './components/DetailedTable';
import ExecutiveSummary from './components/ExecutiveSummary ';
import { 
  Download, 
  AlertCircle, 
  ShieldCheck, 
  LayoutDashboard
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalysis = async (file) => {
    setLoading(true);
    setError(null);
    try {
      const result = await reportService.analyzeReport(file);
      setData(result);
    } catch (err) {
      setError("No se pudo conectar con el servidor de análisis. Verifique su backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const exportPDF = async () => {
    const element = document.getElementById('report-content');
    if (!element) return;

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const margin = 10;
      const contentWidth = pdfWidth - (margin * 2);

      // Obtenemos todas las secciones
      const sections = element.querySelectorAll('.pdf-section');
      let currentPageHeight = margin;

      // Procesamos cada sección de contenido
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        
        const sectionCanvas = await html2canvas(section, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff',
          windowHeight: section.scrollHeight,
        });

        const sectionImgData = sectionCanvas.toDataURL('image/jpeg', 0.95);
        const sectionHeight = (sectionCanvas.height * contentWidth) / sectionCanvas.width;

        // Si la sección cabe en la página actual, la agregamos
        if (currentPageHeight + sectionHeight + margin < pdfHeight) {
          pdf.addImage(sectionImgData, 'JPEG', margin, currentPageHeight, contentWidth, sectionHeight);
          currentPageHeight += sectionHeight + 8;
        } else {
          // Si no cabe, creamos una nueva página
          pdf.addPage();
          currentPageHeight = margin;
          pdf.addImage(sectionImgData, 'JPEG', margin, currentPageHeight, contentWidth, sectionHeight);
          currentPageHeight += sectionHeight + 8;
        }
      }

      pdf.save(`Reporte_SOC_Completo.pdf`);
    } catch (err) {
      console.error("Error en PDF:", err);
      window.print();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 font-sans text-slate-900 antialiased">
      {/* BARRA DE NAVEGACIÓN (NO SE IMPRIME) */}
      <nav className="bg-white border-b border-slate-300 sticky top-0 z-20 no-print">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <ShieldCheck className="text-white" size={20} />
            </div>
            <span className="font-black text-xl tracking-tight">
              ESTANCIALL <span className="text-indigo-600 font-medium text-base">SOC</span>
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            {data && (
              <button 
                onClick={exportPDF}
                className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-slate-700 transition-all"
              >
                <Download size={18} /> Descargar Reporte
              </button>
            )}
            <FileUpload onUpload={handleAnalysis} isLoading={loading} />
          </div>
        </div>
      </nav>

      <main className="py-10 px-4">
        {/* MENSAJE INICIAL */}
        {!data && !loading && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center no-print">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-300 max-w-md">
              <LayoutDashboard className="text-indigo-600 w-16 h-16 mx-auto mb-6 opacity-20" />
              <h2 className="text-2xl font-bold mb-2">Analizador de Ciberseguridad</h2>
              <p className="text-slate-500">Suba el archivo CSV para generar el informe técnico con recomendaciones.</p>
            </div>
          </div>
        )}

        {/* MENSAJE DE ERROR */}
        {error && (
          <div className="max-w-4xl mx-auto mb-8 bg-red-50 border-l-4 border-red-500 p-4 text-red-700 shadow-sm flex items-center gap-3">
            <AlertCircle /> {error}
          </div>
        )}

        {/* HOJA VIRTUAL DEL REPORTE */}
        {data && (
          <div id="report-content" className="bg-white mx-auto p-4 md:p-10 max-w-[210mm]">
            
            {/* SECCIÓN 1: HEADER */}
            <div className="pdf-section border-b-2 border-indigo-600 pb-6 mb-8">
              <h1 className="text-3xl font-black">INFORME DE SEGURIDAD</h1>
              <p className="text-slate-500">Generado el {new Date().toLocaleDateString('es-MX')}</p>
            </div>

            {/* SECCIÓN 2: RIESGO */}
            <div className="pdf-section mb-8">
              <RiskLevel metrics={data.summary_metrics} />
            </div>

            {/* SECCIÓN 3: RESUMEN EJECUTIVO CON PESO */}
            <div className="pdf-section mb-8">
              <ExecutiveSummary data={data} fileType={data.file_type_detected} />
            </div>

            {/* SECCIÓN 4: MÉTRICAS */}
            <div className="pdf-section mb-8 grid grid-cols-2 gap-4">
              {data.summary_metrics.map((m, i) => (
                <MetricCard key={i} {...m} />
              ))}
            </div>

            {/* SECCIÓN 5: GRÁFICAS */}
            {Object.keys(data.charts).map(key => (
              <div key={key} className="pdf-section mb-10">
                <ChartContainer chartKey={key} chartData={data.charts[key]} />
              </div>
            ))}

            {/* SECCIÓN 6: TABLA DETALLADA (si existe) */}
            {data.detailed_data && (
              <div className="pdf-section mb-10">
                <DetailedTable data={data.detailed_data} />
              </div>
            )}

          </div>
        )}
      </main>
    </div>
  );
};

export default App;