import { useState, useMemo } from 'react';
import ProfesorSelector from '../components/ProfesorSelector';
import ProfesorStats from '../components/ProfesorStats';
import { profesorService } from '../services/profesorService';
import { PromedioProfesorResponse, PropuestaMejoraResponse } from '../types/api';

export default function Dashboard() {
  const [selectedDocumento, setSelectedDocumento] = useState<string>('');
  const [profesorData, setProfesorData] = useState<PromedioProfesorResponse | null>(null);
  const [mejorasData, setMejorasData] = useState<PropuestaMejoraResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"categorias" | "actores" | "mejoras">("categorias");

  const handleSelectProfesor = async (documento: string) => {
    setSelectedDocumento(documento);
    
    if (!documento) {
      setProfesorData(null);
      setMejorasData(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const [promedios, mejoras] = await Promise.all([
        profesorService.obtenerPromedios(documento),
        profesorService.obtenerMejoras(documento),
      ]);
      setProfesorData(promedios);
      setMejorasData(mejoras);
    } catch (err) {
      setError('Error al cargar los datos del profesor');
      console.error(err);
      setProfesorData(null);
      setMejorasData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = () => {
    if (!selectedDocumento) return;
    
    // Crear URL para descargar el PDF
    const url = `http://localhost:8000/api/v1/profesores/${selectedDocumento}/export-pdf`;
    
    // Abrir en nueva pestaña para descargar
    window.open(url, '_blank');
  };

  const handleExportAllPDFs = () => {
    // Crear URL para descargar todos los PDFs
    const url = `http://localhost:8000/api/v1/profesores/export-all-pdfs`;
    
    // Abrir en nueva pestaña para descargar
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Dashboard de Evaluaciones Docentes
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Análisis de resultados de evaluaciones por profesor
              </p>
            </div>
            <button
              onClick={handleExportAllPDFs}
              className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-500 text-gray-900 font-semibold rounded-lg hover:bg-secondary-600 transition-colors shadow-md hover:shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Exportar Todos
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Selector de Profesor */}
          <ProfesorSelector 
            onSelectProfesor={handleSelectProfesor}
            selectedDocumento={selectedDocumento}
          />

          {/* Loading State */}
          {loading && (
            <div className="card">
              <div className="animate-pulse space-y-4">
                <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                <div className="h-32 bg-gray-200 rounded"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-64 bg-gray-200 rounded"></div>
                  <div className="h-64 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="card bg-red-50 border border-red-200">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {/* Data Display */}
          {profesorData && !loading && (
            <>
              {/* Estadísticas Generales */}
              <ProfesorStats data={profesorData} />

              {/* Botón Exportar PDF */}
              <div className="card">
                <button
                  onClick={handleExportPDF}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Exportar Reporte a PDF
                </button>
              </div>

              {/* Tabs */}
              <div className="card">
                <div className="border-b border-gray-200">
                  <nav className="-mb-px flex space-x-8">
                    <button
                      onClick={() => setActiveTab('categorias')}
                      className={`${
                        activeTab === 'categorias'
                          ? 'border-primary-500 text-primary-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                    >
                      Por Categoría
                    </button>
                    <button
                      onClick={() => setActiveTab('actores')}
                      className={`${
                        activeTab === 'actores'
                          ? 'border-primary-500 text-primary-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                    >
                      Por Evaluador
                    </button>
                    <button
                      onClick={() => setActiveTab('mejoras')}
                      className={`${
                        activeTab === 'mejoras'
                          ? 'border-primary-500 text-primary-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                    >
                      Propuestas de Mejora
                    </button>
                  </nav>
                </div>

                <div className="mt-6">
                  {/* Tab: Categorías */}
                  {activeTab === 'categorias' && (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Categoría
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Promedio
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Evaluaciones
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {profesorData.promedios_por_categoria.map((cat) => (
                            <tr key={cat.categoria}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {cat.categoria}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${
                                  cat.promedio >= 4.5 ? 'bg-green-100 text-green-800' :
                                  cat.promedio >= 4.0 ? 'bg-blue-100 text-blue-800' :
                                  cat.promedio >= 3.5 ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-red-100 text-red-800'
                                }`}>
                                  {cat.promedio.toFixed(2)}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {cat.total_evaluaciones}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Tab: Actores */}
                  {activeTab === 'actores' && (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Tipo de Evaluador
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Promedio
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Evaluaciones
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {profesorData.promedios_por_actor.map((actor) => (
                            <tr key={actor.actor}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {actor.actor}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${
                                  actor.promedio >= 4.5 ? 'bg-green-100 text-green-800' :
                                  actor.promedio >= 4.0 ? 'bg-blue-100 text-blue-800' :
                                  actor.promedio >= 3.5 ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-red-100 text-red-800'
                                }`}>
                                  {actor.promedio.toFixed(2)}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {actor.total_evaluaciones}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Tab: Mejoras */}
                  {activeTab === 'mejoras' && mejorasData && (
                    <div className="space-y-6">
                      {mejorasData.categorias_a_mejorar.length === 0 ? (
                        <div className="text-center py-8">
                          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            ¡Excelente desempeño!
                          </h3>
                          <p className="text-gray-600">
                            Todas las categorías tienen calificaciones superiores a 4.0
                          </p>
                        </div>
                      ) : (
                        mejorasData.categorias_a_mejorar.map((categoria, idx) => (
                          <div key={idx} className="border border-orange-200 rounded-lg p-6 bg-orange-50">
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                  {categoria.categoria}
                                </h3>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-200 text-orange-800">
                                    Promedio: {categoria.promedio_categoria.toFixed(2)}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-4">
                              {categoria.recomendaciones.map((rec, recIdx) => (
                                <div key={recIdx} className="bg-white rounded-lg p-4 border border-gray-200">
                                  <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0">
                                      <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                                        <span className="text-primary-600 font-semibold text-sm">
                                          {rec.calificacion_promedio.toFixed(1)}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-sm text-gray-700 mb-2">
                                        <span className="font-medium">{rec.codigo_pregunta}:</span> {rec.texto_pregunta}
                                      </p>
                                      <div className="bg-blue-50 border-l-4 border-primary-600 p-3 rounded">
                                        <p className="text-sm text-gray-800">
                                          <span className="font-semibold text-primary-600">💡 Recomendación:</span> {rec.recomendacion}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Empty State */}
          {!selectedDocumento && !loading && (
            <div className="card text-center py-12">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                Selecciona un profesor
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Elige un profesor de la lista para ver sus evaluaciones y estadísticas.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
