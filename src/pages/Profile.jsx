import { useState, useMemo, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useDreams } from '../hooks/useDreams';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, logout, updateUserProfile } = useAuth();
  const { dreams } = useDreams();
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState(user?.displayName || '');
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const initials = useMemo(() => {
    if (user?.displayName) {
      return user.displayName.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    }
    return user?.email?.[0]?.toUpperCase() || '?';
  }, [user]);

  const stats = useMemo(() => {
    const total = dreams.length;
    const avgVividness = total > 0
      ? (dreams.reduce((sum, d) => sum + (d.vividness || 0), 0) / total).toFixed(1)
      : '0';
    return { total, avgVividness };
  }, [dreams]);

  const accountCreated = useMemo(() => {
    if (!user?.metadata?.creationTime) return 'Unknown';
    return new Date(user.metadata.creationTime).toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric',
    });
  }, [user]);

  const handleSaveName = useCallback(async () => {
    if (!newName.trim()) return;
    setSaving(true);
    try {
      await updateUserProfile({ displayName: newName.trim() });
      toast.success('Profile updated');
      setEditingName(false);
    } catch (err) {
      toast.error(err.message);
    } finally { setSaving(false); }
  }, [newName, updateUserProfile]);

  const handleLogout = useCallback(async () => {
    setLoggingOut(true);
    try {
      await logout();
    } catch (err) {
      toast.error(err.message);
      setLoggingOut(false);
    }
  }, [logout]);

  return (
    <div className="w-full">
      <div className="max-w-xl mx-auto px-6 py-10">
        
        <div className="mb-10 animate-fade-in">
          <h1 className="text-2xl font-semibold text-[var(--color-text-main)] tracking-tight mb-1">Profile</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">Manage your account settings.</p>
        </div>

        {/* Profile Card */}
        <div className="premium-card p-8 mb-8 flex flex-col items-center animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-[var(--color-surface-hover)] border border-[var(--color-border)] flex items-center justify-center text-2xl font-semibold text-[var(--color-text-main)] mb-6">
            {initials}
          </div>

          {editingName ? (
            <div className="flex items-center gap-2 w-full max-w-xs mb-2">
              <input
                type="text" value={newName} onChange={(e) => setNewName(e.target.value)}
                className="flex-1 px-4 py-2 text-sm text-center" autoFocus
              />
              <button onClick={handleSaveName} disabled={saving} className="px-4 py-2 rounded-lg bg-[var(--color-text-main)] text-[var(--color-app-bg)] text-sm font-semibold hover:bg-gray-200 disabled:opacity-50">
                {saving ? '...' : 'Save'}
              </button>
              <button onClick={() => setEditingName(false)} className="px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)]">
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-lg font-semibold text-[var(--color-text-main)]">{user?.displayName || 'Set Display Name'}</h2>
              <button onClick={() => { setNewName(user?.displayName || ''); setEditingName(true); }} className="text-[var(--color-text-tertiary)] hover:text-[var(--color-text-main)] transition-colors text-sm">
                Edit
              </button>
            </div>
          )}
          <p className="text-sm text-[var(--color-text-secondary)]">{user?.email}</p>
        </div>

        {/* Info List */}
        <div className="premium-card mb-8 animate-fade-in divide-y divide-[var(--color-border)]">
          <div className="p-5 flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--color-text-secondary)]">Member Since</span>
            <span className="text-sm font-medium text-[var(--color-text-main)]">{accountCreated}</span>
          </div>
          <div className="p-5 flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--color-text-secondary)]">Total Entries</span>
            <span className="text-sm font-medium text-[var(--color-text-main)]">{stats.total}</span>
          </div>
          <div className="p-5 flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--color-text-secondary)]">Average Vividness</span>
            <span className="text-sm font-medium text-[var(--color-text-main)]">{stats.avgVividness} / 10</span>
          </div>
        </div>

        <button
          onClick={handleLogout} disabled={loggingOut}
          className="w-full py-3 rounded-lg border border-[var(--color-danger)]/50 text-[var(--color-danger)] text-sm font-semibold hover:bg-[var(--color-danger)]/10 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 animate-fade-in"
        >
          {loggingOut ? <LoadingSpinner size="sm" /> : 'Sign Out'}
        </button>

      </div>
    </div>
  );
};

export default Profile;
