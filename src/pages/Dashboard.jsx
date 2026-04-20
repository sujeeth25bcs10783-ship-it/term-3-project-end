import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useDreams } from '../hooks/useDreams';
import DreamCard from '../components/DreamCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const { user } = useAuth();
  const { dreams, loading } = useDreams();
  const navigate = useNavigate();

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const stats = useMemo(() => {
    const totalDreams = dreams.length;
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const dreamsThisMonth = dreams.filter(d => new Date(d.date) >= startOfMonth).length;

    const emotionCounts = {};
    dreams.forEach(d => (d.emotions || []).forEach(e => emotionCounts[e] = (emotionCounts[e] || 0) + 1));
    const mostCommonEmotion = Object.entries(emotionCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None';

    const sortedDates = [...new Set(dreams.map(d => d.date))].sort((a, b) => new Date(a) - new Date(b));
    let longestStreak = 0, currentStreak = 1;
    for (let i = 1; i < sortedDates.length; i++) {
      if (Math.round((new Date(sortedDates[i]) - new Date(sortedDates[i - 1])) / 86400000) === 1) currentStreak++;
      else { longestStreak = Math.max(longestStreak, currentStreak); currentStreak = 1; }
    }
    longestStreak = Math.max(longestStreak, currentStreak);
    if (sortedDates.length === 0) longestStreak = 0;

    return { totalDreams, dreamsThisMonth, mostCommonEmotion, longestStreak };
  }, [dreams]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" text="Loading..." /></div>;

  return (
    <div className="w-full">
      <div className="max-w-4xl mx-auto px-6 py-10">
        
        {/* Header */}
        <div className="mb-10 animate-fade-in">
          <h1 className="text-2xl font-semibold text-[var(--color-text-main)] tracking-tight mb-1">
            {greeting}, {user?.displayName || 'User'}
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)]">Here is an overview of your recent dream activity.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 animate-fade-in">
          {[
            { label: 'Total Entries', value: stats.totalDreams },
            { label: 'This Month', value: stats.dreamsThisMonth },
            { label: 'Top Emotion', value: stats.mostCommonEmotion },
            { label: 'Streak', value: `${stats.longestStreak} Days` }
          ].map((stat, i) => (
            <div key={stat.label} className="premium-card p-5">
              <span className="block text-xs font-medium text-[var(--color-text-tertiary)] uppercase tracking-wider mb-2">{stat.label}</span>
              <span className="block text-xl font-semibold text-[var(--color-text-main)] tracking-tight">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Recent Dreams */}
        <div className="animate-fade-in">
          <div className="flex items-center justify-between mb-6 border-b border-[var(--color-border)] pb-4">
            <h2 className="text-lg font-semibold text-[var(--color-text-main)] tracking-tight">Recent Entries</h2>
            <button 
              onClick={() => navigate('/journal/new')}
              className="text-sm font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors"
            >
              + New Entry
            </button>
          </div>

          {dreams.length === 0 ? (
            <div className="premium-card p-10 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded bg-[var(--color-surface-hover)] border border-[var(--color-border)] flex items-center justify-center mb-4">
                <span className="text-gray-500">📝</span>
              </div>
              <h3 className="text-base font-semibold text-[var(--color-text-main)] mb-1">No dreams recorded</h3>
              <p className="text-sm text-[var(--color-text-secondary)] mb-6">Start logging your dreams to build your journal.</p>
              <button 
                onClick={() => navigate('/journal/new')}
                className="px-5 py-2.5 rounded-lg bg-[var(--color-text-main)] text-[var(--color-app-bg)] text-sm font-semibold hover:bg-gray-200 transition-colors"
              >
                Create Entry
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {dreams.slice(0, 5).map((dream) => (
                <DreamCard key={dream.id} dream={dream} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
