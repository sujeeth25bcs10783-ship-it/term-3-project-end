import { useState, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDreams } from '../hooks/useDreams';
import EmotionSelector from '../components/EmotionSelector';
import TagInput from '../components/TagInput';
import Modal from '../components/Modal';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const DREAM_TYPES = ['Normal', 'Lucid', 'Nightmare', 'Recurring', 'Vivid'];

const DreamDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dreams, loading, updateDream, deleteDream } = useDreams();
  const [editing, setEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [saving, setSaving] = useState(false);

  const dream = useMemo(() => dreams.find((d) => d.id === id), [dreams, id]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [vividness, setVividness] = useState(5);
  const [emotions, setEmotions] = useState([]);
  const [tags, setTags] = useState([]);
  const [dreamType, setDreamType] = useState('Normal');
  const [date, setDate] = useState('');

  const startEditing = useCallback(() => {
    if (!dream) return;
    setTitle(dream.title || '');
    setDescription(dream.description || '');
    setVividness(dream.vividness || 5);
    setEmotions(dream.emotions || []);
    setTags(dream.tags || []);
    setDreamType(dream.dreamType || 'Normal');
    setDate(dream.date || '');
    setEditing(true);
  }, [dream]);

  const handleSave = useCallback(async () => {
    if (!title.trim() || description.trim().length < 20) {
      toast.error('Title required & description min 20 chars');
      return;
    }
    setSaving(true);
    try {
      await updateDream(id, { title: title.trim(), description: description.trim(), vividness, emotions, tags, dreamType, date });
      toast.success('Entry updated');
      setEditing(false);
    } catch (err) {
      toast.error(err.message);
    } finally { setSaving(false); }
  }, [id, title, description, vividness, emotions, tags, dreamType, date, updateDream]);

  const handleDelete = useCallback(async () => {
    try {
      await deleteDream(id);
      toast.success('Entry deleted');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message);
    }
  }, [id, deleteDream, navigate]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" /></div>;
  if (!dream) return <div className="min-h-screen flex items-center justify-center">Dream not found</div>;

  return (
    <div className="w-full">
      <div className="max-w-3xl mx-auto px-6 py-10">
        
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <button onClick={() => navigate('/dashboard')} className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)] transition-colors">
            ← Back
          </button>
          <div className="flex gap-3">
            {!editing && (
              <button onClick={startEditing} className="px-4 py-2 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-main)] text-sm font-medium hover:bg-gray-800 transition-colors">
                Edit
              </button>
            )}
            <button onClick={() => setShowDeleteModal(true)} className="px-4 py-2 rounded-lg text-[var(--color-danger)] text-sm font-medium hover:bg-[var(--color-danger)]/10 transition-colors">
              Delete
            </button>
          </div>
        </div>

        {editing ? (
          <div className="premium-card p-6 sm:p-8 space-y-6 animate-fade-in">
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-3 text-sm font-semibold" />
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={8} className="w-full px-4 py-3 text-sm resize-y" />
            
            <div className="border-t border-[var(--color-border)] pt-6">
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-2 uppercase">Vividness ({vividness}/10)</label>
              <input type="range" min="1" max="10" value={vividness} onChange={(e) => setVividness(Number(e.target.value))} className="w-full h-1.5 bg-[var(--color-border)] rounded-full appearance-none accent-[var(--color-primary)]" />
            </div>

            <div className="border-t border-[var(--color-border)] pt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-3 uppercase">Emotions</label>
                <EmotionSelector selectedEmotions={emotions} onToggle={(em) => setEmotions(p => p.includes(em) ? p.filter(x => x !== em) : [...p, em])} />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-3 uppercase">Tags</label>
                <TagInput tags={tags} onAddTag={(t) => setTags(p => [...p, t])} onRemoveTag={(t) => setTags(p => p.filter(x => x !== t))} />
              </div>
            </div>

            <div className="border-t border-[var(--color-border)] pt-6 grid grid-cols-2 gap-4">
              <select value={dreamType} onChange={(e) => setDreamType(e.target.value)} className="w-full px-4 py-2 text-sm">
                {DREAM_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-2 text-sm" style={{ colorScheme: 'dark' }} />
            </div>

            <div className="flex gap-3 justify-end pt-4">
              <button onClick={() => setEditing(false)} className="px-5 py-2.5 rounded-lg border border-[var(--color-border)] text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)]">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="px-5 py-2.5 rounded-lg bg-[var(--color-text-main)] text-[var(--color-app-bg)] text-sm font-semibold hover:bg-gray-200 disabled:opacity-50 flex items-center gap-2">
                {saving ? <LoadingSpinner size="sm" /> : 'Save Changes'}
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-[var(--color-text-main)] tracking-tight mb-2">{dream.title}</h1>
              <div className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
                <span>{new Date(dream.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                <span>•</span>
                <span>{dream.dreamType || 'Normal'}</span>
                <span>•</span>
                <span>Vividness {dream.vividness}/10</span>
              </div>
            </div>

            <div className="premium-card p-6 sm:p-8 mb-8">
              <p className="text-[var(--color-text-main)] leading-relaxed whitespace-pre-wrap text-base">{dream.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {(dream.emotions || []).length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider mb-3">Emotions</h3>
                  <div className="flex flex-wrap gap-2">
                    {dream.emotions.map((em) => <span key={em} className="clean-tag">{em}</span>)}
                  </div>
                </div>
              )}
              {(dream.tags || []).length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {dream.tags.map((tag) => <span key={tag} className="clean-tag">{tag}</span>)}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Modal isOpen={showDeleteModal} onConfirm={handleDelete} onCancel={() => setShowDeleteModal(false)} title="Delete Entry" message="Are you sure you want to delete this entry? This action cannot be undone." />
    </div>
  );
};

export default DreamDetail;
