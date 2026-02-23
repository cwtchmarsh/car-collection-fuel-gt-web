import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

interface CostPieChartProps {
  purchase: number;
  fuel: number;
  maintenance: number;
}

const COLORS = ['#59ddff', '#ff9a7e', '#a4ffb9'];

export const CostPieChart = ({ purchase, fuel, maintenance }: CostPieChartProps) => {
  const data = [
    { name: 'Purchase', value: purchase },
    { name: 'Fuel', value: fuel },
    { name: 'Maintenance', value: maintenance }
  ];

  return (
    <div className="panel chart-panel">
      <h4>Cost Breakdown</h4>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Tooltip contentStyle={{ background: '#0e1727', border: '1px solid rgba(126,168,201,0.35)' }} />
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={48} outerRadius={76}>
            {data.map((entry, idx) => <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />)}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
