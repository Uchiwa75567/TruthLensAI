import {
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '../ui/Card';

interface AnalyticsChartsProps {
  trendData: { day: string; count: number }[];
  pieData: { name: string; value: number }[];
}

export const AnalyticsCharts = ({ trendData, pieData }: AnalyticsChartsProps) => (
  <div className="grid gap-5 lg:grid-cols-2">
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-white">Total Analyzed Media</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData}>
            <XAxis dataKey="day" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />
            <Tooltip contentStyle={{ background: '#020617', border: '1px solid #334155', borderRadius: 12 }} />
            <Line type="monotone" dataKey="count" stroke="#F4B731" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>

    <Card>
      <h3 className="mb-4 text-lg font-semibold text-white">Flagged vs Safe Content</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90}>
              <Cell fill="#F4B731" />
              <Cell fill="#2A2A2A" />
            </Pie>
            <Legend />
            <Tooltip contentStyle={{ background: '#020617', border: '1px solid #334155', borderRadius: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  </div>
);
