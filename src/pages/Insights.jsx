import { useMemo } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { useDreams } from '../hooks/useDreams';
import LoadingSpinner from '../components/LoadingSpinner';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const chartOptions = (titleText) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: { display: true, text: titleText, color: '#FAFAFA', font: { family: 'Inter', size: 14, weight: '600' }, padding: { bottom: 20 } },
    tooltip: { backgroundColor: '#121216', titleColor: '#FAFAFA', bodyColor: '#A1A1AA', borderColor: '#27272A', borderWidth: 1, cornerRadius: 8, padding: 12 },
  },
  scales: {
    x: { ticks: { color: '#52525B', font: { size: 11, family: 'Inter' } }, grid: { display: false }, border: { display: false } },
    y: { ticks: { color: '#52525B', font: { size: 11, family: 'Inter' }, stepSize: 1 }, grid: { color: '#27272A', borderDash: [4, 4] }, border: { display: false }, beginAtZero: true },
  },
});

const Insights = () => {
  const { dreams, loading } = useDreams();

  const emotionData = useMemo(() => {
    const counts = {};
    dreams.forEach((d) => (d.emotions || []).forEach((e) => { counts[e] = (counts[e] || 0) + 1; }));
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    return {
      labels: sorted.map(([k]) => k),
      datasets: [{ data: sorted.map(([, v]) => v), backgroundColor: '#6366F1', borderRadius: 4 }],
    };
  }, [dreams]);

  const activityData = useMemo(() => {
    const today = new Date();
    const labels = [];
    const counts = {};
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      labels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
      counts[key] = 0;
    }
    dreams.forEach((d) => { if (counts[d.date] !== undefined) counts[d.date]++; });
    return {
      labels,
      datasets: [{ data: Object.values(counts), borderColor: '#6366F1', backgroundColor: 'rgba(99,102,241,0.1)', tension: 0.3, fill: true, pointRadius: 0, pointHoverRadius: 6 }],
    };
  }, [dreams]);

  const symbolData = useMemo(() => {
    const counts = {};
    dreams.forEach((d) => (d.tags || []).forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 10);
    return {
      labels: sorted.map(([k]) => k),
      datasets: [{ data: sorted.map(([, v]) => v), backgroundColor: '#3F3F46', borderRadius: 4 }],
    };
  }, [dreams]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" /></div>;

  return (
    <div className="w-full">
      <div className="max-w-5xl mx-auto px-6 py-10">
        
        <div className="mb-10 animate-fade-in">
          <h1 className="text-2xl font-semibold text-[var(--color-text-main)] tracking-tight mb-1">Insights</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">Analytics based on your journal entries.</p>
        </div>

        {dreams.length === 0 ? (
           <div className="premium-card p-10 text-center">
             <p className="text-sm text-[var(--color-text-secondary)]">Not enough data to generate insights.</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
            <div className="premium-card p-6">
              <div className="h-[300px]"><Bar data={emotionData} options={chartOptions('Emotional Landscape')} /></div>
            </div>
            <div className="premium-card p-6">
              <div className="h-[300px]"><Line data={activityData} options={chartOptions('Activity (Last 30 Days)')} /></div>
            </div>
            {symbolData.labels.length > 0 && (
              <div className="premium-card p-6 lg:col-span-2">
                <div className="h-[300px]">
                  <Bar data={symbolData} options={{ ...chartOptions('Top Symbols'), indexAxis: 'y' }} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Insights;
