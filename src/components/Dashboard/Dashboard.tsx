import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import './Dashboard.css';

// Datos simulados
const gastosPorCategoria = [
  { name: 'Comida', value: 350 },
  { name: 'Transporte', value: 120 },
  { name: 'Entretenimiento', value: 90 },
  { name: 'Vivienda', value: 400 },
  { name: 'Otros', value: 60 },
];

const gastosPorMes = [
  { mes: 'Mar', gasto: 320 },
  { mes: 'Abr', gasto: 280 },
  { mes: 'May', gasto: 350 },
  { mes: 'Jun', gasto: 400 },
  { mes: 'Jul', gasto: 370 },
  { mes: 'Ago', gasto: 420 },
];

const pastelColors = ['#A5DEE5', '#FFB7B2', '#B6E2D3', '#F7D6E0', '#FFF5BA'];

const totalCategorias = gastosPorCategoria.reduce((acc, curr) => acc + curr.value, 0);
const totalMeses = gastosPorMes.reduce((acc, curr) => acc + curr.gasto, 0);

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Dashboard de Gastos</h2>
      <div className="dashboard-grid">
        {/* Pie Chart Card */}
        <div className="dashboard-card">
          <h3>Distribución por Categoría</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={gastosPorCategoria}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={70}
                innerRadius={40}
                fill="#8884d8"
                label
              >
                {gastosPorCategoria.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={pastelColors[idx % pastelColors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <div className="dashboard-total">
            Total: <span>${totalCategorias}</span>
          </div>
        </div>
        {/* Bar Chart Card */}
        <div className="dashboard-card">
          <h3>Gastos últimos 6 meses</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={gastosPorMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="gasto" fill="#A5DEE5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="dashboard-total">
            Total: <span>${totalMeses}</span>
          </div>
        </div>
      </div>
    </div>
  );
}