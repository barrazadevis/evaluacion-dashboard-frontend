import api from './api';
import { ENDPOINTS } from '../config/api';
import { ProfesorListItem, PromedioProfesorResponse, DetalleEvaluacionResponse, PropuestaMejoraResponse } from '../types/api';

export const profesorService = {
  /**
   * Obtiene la lista de todos los profesores
   */
  async listarProfesores(): Promise<ProfesorListItem[]> {
    const response = await api.get<ProfesorListItem[]>(ENDPOINTS.profesores.list());
    return response.data;
  },

  /**
   * Obtiene los promedios de un profesor específico
   */
  async obtenerPromedios(documento: string, periodo?: string): Promise<PromedioProfesorResponse> {
    const url = ENDPOINTS.profesores.promedios(documento);
    const params = periodo ? { periodo } : {};
    const response = await api.get<PromedioProfesorResponse>(url, { params });
    return response.data;
  },

  /**
   * Obtiene el detalle de evaluaciones por pregunta
   */
  async obtenerDetalle(documento: string, periodo?: string): Promise<DetalleEvaluacionResponse> {
    const url = ENDPOINTS.profesores.detalle(documento);
    const params = periodo ? { periodo } : {};
    const response = await api.get<DetalleEvaluacionResponse>(url, { params });
    return response.data;
  },

  /**
   * Obtiene propuestas de mejora para categorías con promedio < 4
   */
  async obtenerMejoras(documento: string, periodo?: string): Promise<PropuestaMejoraResponse> {
    const url = ENDPOINTS.profesores.mejoras(documento);
    const params = periodo ? { periodo } : {};
    const response = await api.get<PropuestaMejoraResponse>(url, { params });
    return response.data;
  },
};

export const estadisticasService = {
  /**
   * Obtiene la lista de períodos disponibles
   */
  async obtenerPeriodos(): Promise<string[]> {
    const response = await api.get<string[]>(ENDPOINTS.estadisticas.periodos());
    return response.data;
  },

  /**
   * Obtiene la lista de actores (tipos de evaluadores)
   */
  async obtenerActores(): Promise<string[]> {
    const response = await api.get<string[]>(ENDPOINTS.estadisticas.actores());
    return response.data;
  },
};
