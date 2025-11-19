import { PromedioProfesorResponse } from '../types/api';

interface ProfesorStatsProps {
  data: PromedioProfesorResponse;
}

export default function ProfesorStats({ data }: ProfesorStatsProps) {
  const getColorClass = (promedio: number) => {
    if (promedio >= 4.5) return 'text-green-600 bg-green-50';
    if (promedio >= 4.0) return 'text-blue-600 bg-blue-50';
    if (promedio >= 3.5) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const promedioClass = getColorClass(data.promedio_general);

  return (
    <div className="card">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{data.nombre_completo}</h2>
        <p className="text-gray-600">Documento: {data.documento}</p>
        {data.periodo && <p className="text-gray-600">Período: {data.periodo}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`p-6 rounded-lg ${promedioClass}`}>
          <p className="text-sm font-medium">Promedio General</p>
          <p className="text-4xl font-bold mt-2">{data.promedio_general.toFixed(2)}</p>
        </div>

        <div className="p-6 rounded-lg bg-gray-50">
          <p className="text-sm font-medium text-gray-700">Total de Evaluaciones</p>
          <p className="text-4xl font-bold mt-2 text-gray-900">{data.total_evaluaciones}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600">Categorías Evaluadas</p>
          <p className="text-2xl font-semibold text-gray-900">{data.promedios_por_categoria.length}</p>
        </div>
        
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600">Tipos de Evaluadores</p>
          <p className="text-2xl font-semibold text-gray-900">{data.promedios_por_actor.length}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600">Mejor Categoría</p>
          <p className="text-sm font-semibold text-gray-900">
            {data.promedios_por_categoria.reduce((max, cat) => 
              cat.promedio > max.promedio ? cat : max
            ).categoria_corta}
          </p>
        </div>
      </div>
    </div>
  );
}
