import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

interface TelemetryLineChartProps {
  data: Array<Record<string, number | string | undefined>>;
  xKey: string;
  yKey: string;
  label: string;
  color?: string;
}

export const TelemetryLineChart = ({ data, xKey, yKey, label, color = '#59ddff' }: TelemetryLineChartProps) => (
  <div className="panel chart-panel">
    <h4>{label}</h4>
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.08)" />
        <XAxis dataKey={xKey} stroke="#8ea6b8" />
        <YAxis stroke="#8ea6b8" />
        <Tooltip contentStyle={{ background: '#0e1727', border: '1px solid rgba(126,168,201,0.35)' }} />
        <Line type="monotone" dataKey={yKey} stroke={color} strokeWidth={2.2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);
