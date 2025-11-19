import { useEffect, useState } from 'react';
import { profesorService } from '../services/profesorService';
import { ProfesorListItem } from '../types/api';

interface ProfesorSelectorProps {
  onSelectProfesor: (documento: string) => void;
  selectedDocumento?: string;
}

export default function ProfesorSelector({ onSelectProfesor, selectedDocumento }: ProfesorSelectorProps) {
  const [profesores, setProfesores] = useState<ProfesorListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadProfesores();
  }, []);

  const loadProfesores = async () => {
    try {
      setLoading(true);
      const data = await profesorService.listarProfesores();
      setProfesores(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar profesores');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredProfesores = profesores.filter((profesor) => {
    return profesor.documento === searchTerm;
  });

  if (loading) {
    return (
      <div className="card">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card bg-red-50 border border-red-200">
        <p className="text-red-600">{error}</p>
        <button onClick={loadProfesores} className="btn-primary mt-2">
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <label htmlFor="profesor-search" className="block text-sm font-medium text-gray-700 mb-2">
        Buscar Profesor
      </label>
      
      {/* Buscador con autocompletado */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
        </div>
        <input
          id="profesor-search"
          type="text"
          placeholder="Ingrese el número de documento..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
          >
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </button>
        )}
        
        {/* Dropdown de resultados */}
        {searchTerm && (
          <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-80 overflow-y-auto">
            {filteredProfesores.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <svg className="mx-auto h-10 w-10 text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <p className="text-sm font-medium">Documento no encontrado</p>
                <p className="text-xs mt-1">Verifica el número de documento</p>
              </div>
            ) : (
              <>
                <div className="px-3 py-2 bg-gray-50 border-b border-gray-200">
                  <p className="text-xs text-gray-600 flex items-center">
                    <svg className="h-4 w-4 mr-1.5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                    </svg>
                    Profesor encontrado
                  </p>
                </div>
                <div className="divide-y divide-gray-100">
                  {filteredProfesores.map((profesor) => (
                    <button
                      key={profesor.documento}
                      onClick={() => {
                        onSelectProfesor(profesor.documento);
                        setSearchTerm('');
                      }}
                      className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                        selectedDocumento === profesor.documento ? 'bg-primary-50' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium truncate ${
                            selectedDocumento === profesor.documento ? 'text-primary-900' : 'text-gray-900'
                          }`}>
                            {profesor.nombre_completo}
                          </p>
                          <p className={`text-xs truncate ${
                            selectedDocumento === profesor.documento ? 'text-primary-700' : 'text-gray-500'
                          }`}>
                            Doc: {profesor.documento}
                          </p>
                        </div>
                        <div className="ml-3 flex-shrink-0">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                            selectedDocumento === profesor.documento 
                              ? 'bg-primary-100 text-primary-800' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {profesor.total_evaluaciones}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
      
      {selectedDocumento && !searchTerm && (
        <div className="mt-3 p-3 bg-primary-50 border border-primary-200 rounded-lg">
          <p className="text-sm text-primary-900 font-medium">
            Profesor seleccionado:
          </p>
          <p className="text-sm text-primary-700 mt-1">
            {profesores.find(p => p.documento === selectedDocumento)?.nombre_completo}
          </p>
          <p className="text-xs text-primary-600 mt-0.5">
            Doc: {selectedDocumento}
          </p>
        </div>
      )}
    </div>
  );
}
