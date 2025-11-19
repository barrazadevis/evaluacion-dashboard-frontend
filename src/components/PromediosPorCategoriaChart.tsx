import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PromedioPorCategoria } from '../types/api';

interface PromediosPorCategoriaChartProps {
  data: PromedioPorCategoria[];
}

export default function PromediosPorCategoriaChart({ data }: PromediosPorCategoriaChartProps) {
  const chartData = data.map(cat => ({
    name: cat.categoria_corta,
    promedio: Number(cat.promedio.toFixed(2)),
    evaluaciones: cat.total_evaluaciones,
  }));

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Promedios por Categoría</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="name" 
            angle={-45}
            textAnchor="end"
            height={100}
          />
          <YAxis domain={[0, 5]} />
          <Tooltip 
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                    <p className="font-semibold">{payload[0].payload.name}</p>
                    <p className="text-primary-600">
                      Promedio: {payload[0].value}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {payload[0].payload.evaluaciones} evaluaciones
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend />
          <Bar dataKey="promedio" fill="#0ea5e9" name="Promedio" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
