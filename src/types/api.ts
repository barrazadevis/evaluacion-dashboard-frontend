export interface ProfesorListItem {
  documento: string;
  nombre_completo: string;
  total_evaluaciones: number;
}

export interface PromedioPorCategoria {
  categoria: string;
  categoria_corta: string;
  promedio: number;
  total_evaluaciones: number;
}

export interface PromedioPorActor {
  actor: string;
  promedio: number;
  total_evaluaciones: number;
}

export interface PromedioProfesorResponse {
  documento: string;
  nombre_completo: string;
  periodo: string | null;
  promedio_general: number;
  total_evaluaciones: number;
  promedios_por_categoria: PromedioPorCategoria[];
  promedios_por_actor: PromedioPorActor[];
}

export interface RespuestaPregunta {
  codigo_pregunta: string;
  texto_pregunta: string;
  categoria: string;
  calificacion: number | null;
  tipo_formulario: string;
}

export interface DetalleEvaluacionResponse {
  documento: string;
  nombre_completo: string;
  periodo: string | null;
  total_evaluaciones: number;
  respuestas: RespuestaPregunta[];
}

export interface RecomendacionMejora {
  codigo_pregunta: string;
  texto_pregunta: string;
  calificacion_promedio: number;
  recomendacion: string;
}

export interface MejoraPorCategoria {
  categoria: string;
  promedio_categoria: number;
  recomendaciones: RecomendacionMejora[];
}

export interface PropuestaMejoraResponse {
  documento: string;
  nombre_completo: string;
  periodo: string | null;
  categorias_a_mejorar: MejoraPorCategoria[];
}
