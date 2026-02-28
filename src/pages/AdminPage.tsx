import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AnalyticsCharts } from '../components/charts/AnalyticsCharts';
import { RiskBadge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { useAppState } from '../context/AppStateContext';
import { formatDateTime, toPercent } from '../utils/format';

export const AdminPage = () => {
  const { analyses, flaggedContent, activity } = useAppState();
  const [riskFilter, setRiskFilter] = useState<'all' | 'low' | 'suspicious' | 'high'>('all');
  const [search, setSearch] = useState('');

  const filteredFlagged = useMemo(
    () =>
      flaggedContent.filter((item) => {
        const riskMatch = riskFilter === 'all' || item.riskLevel === riskFilter;
        const searchMatch = item.verificationId.toLowerCase().includes(search.toLowerCase());
        return riskMatch && searchMatch;
      }),
    [flaggedContent, riskFilter, search],
  );

  const trendData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => ({
    day,
    count: Math.max(2, Math.floor(analyses.length / 2) + Math.floor(Math.random() * 7)),
  }));

  const pieData = [
    { name: 'Flagged', value: flaggedContent.length || 1 },
    { name: 'Safe', value: Math.max(analyses.length - flaggedContent.length, 1) },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold text-white">Analytics Dashboard (Admin View)</h1>
      <AnalyticsCharts trendData={trendData} pieData={pieData} />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 text-lg font-semibold text-white">Recent Activity Log</h3>
          <div className="space-y-2">
            {activity.length === 0 && <p className="text-sm text-slate-400">No activity yet. Analyze content to populate logs.</p>}
            {activity.slice(0, 6).map((entry) => (
              <div key={entry.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-sm text-white">{entry.action}</p>
                <p className="text-xs text-slate-400">
                  {entry.verificationId} • {formatDateTime(entry.timestamp)}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 text-lg font-semibold text-white">Flagged Content Database</h3>
          <div className="mb-3 flex flex-wrap gap-2">
            {(['all', 'low', 'suspicious', 'high'] as const).map((level) => (
              <button
                key={level}
                onClick={() => setRiskFilter(level)}
                className={`rounded-lg border px-3 py-1 text-xs uppercase ${
                  riskFilter === level
                    ? 'border-electric-blue bg-electric-blue/20 text-electric-blue'
                    : 'border-white/20 text-slate-300'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <label className="mb-3 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">
            <Search size={14} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full bg-transparent outline-none"
              placeholder="Search verification ID"
            />
          </label>

          <div className="overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-3 py-2">ID</th>
                  <th className="px-3 py-2">Score</th>
                  <th className="px-3 py-2">Risk</th>
                </tr>
              </thead>
              <tbody>
                {filteredFlagged.length === 0 && (
                  <tr>
                    <td className="px-3 py-3 text-slate-400" colSpan={3}>
                      No matching records
                    </td>
                  </tr>
                )}
                {filteredFlagged.map((item) => (
                  <tr key={item.verificationId} className="border-t border-white/10">
                    <td className="px-3 py-2 text-slate-200">{item.verificationId}</td>
                    <td className="px-3 py-2 text-slate-200">{toPercent(item.credibilityScore)}</td>
                    <td className="px-3 py-2">
                      <RiskBadge level={item.riskLevel} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};
