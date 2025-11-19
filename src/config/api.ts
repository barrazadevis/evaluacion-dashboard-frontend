// API Base URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

// API Endpoints
export const ENDPOINTS = {
  profesores: {
    list: () => `${API_BASE_URL}/profesores/`,
    promedios: (documento: string) => `${API_BASE_URL}/profesores/${documento}/promedios`,
    detalle: (documento: string) => `${API_BASE_URL}/profesores/${documento}/detalle`,
    mejoras: (documento: string) => `${API_BASE_URL}/profesores/${documento}/mejoras`,
  },
  estadisticas: {
    periodos: () => `${API_BASE_URL}/estadisticas/periodos`,
    actores: () => `${API_BASE_URL}/estadisticas/actores`,
  },
};
