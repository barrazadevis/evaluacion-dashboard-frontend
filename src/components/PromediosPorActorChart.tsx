import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import { PromedioPorActor } from '../types/api';

interface PromediosPorActorChartProps {
  data: PromedioPorActor[];
}

export default function PromediosPorActorChart({ data }: PromediosPorActorChartProps) {
  const chartData = data.map(actor => ({
    actor: actor.actor,
    promedio: Number(actor.promedio.toFixed(2)),
    evaluaciones: actor.total_evaluaciones,
  }));

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Promedios por Tipo de Evaluador</h3>
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart data={chartData}>
          <PolarGrid />
          <PolarAngleAxis dataKey="actor" />
          <PolarRadiusAxis domain={[0, 5]} />
          <Tooltip 
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                    <p className="font-semibold">{payload[0].payload.actor}</p>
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
          <Radar 
            name="Promedio" 
            dataKey="promedio" 
            stroke="#0ea5e9" 
            fill="#0ea5e9" 
            fillOpacity={0.6} 
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
