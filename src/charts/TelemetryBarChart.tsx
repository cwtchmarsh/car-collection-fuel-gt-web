import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface TelemetryBarChartProps {
  data: Array<Record<string, number | string>>;
  xKey: string;
  yKey: string;
  label: string;
}

export const TelemetryBarChart = ({ data, xKey, yKey, label }: TelemetryBarChartProps) => (
  <div className="panel chart-panel">
    <h4>{label}</h4>
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.08)" />
        <XAxis dataKey={xKey} stroke="#8ea6b8" />
        <YAxis stroke="#8ea6b8" />
        <Tooltip contentStyle={{ background: '#0e1727', border: '1px solid rgba(126,168,201,0.35)' }} />
        <Bar dataKey={yKey} fill="#94ffcc" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);
