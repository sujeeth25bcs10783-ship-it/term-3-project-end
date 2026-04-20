import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDreams } from '../hooks/useDreams';
import EmotionSelector from '../components/EmotionSelector';
import TagInput from '../components/TagInput';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const DREAM_TYPES = ['Normal', 'Lucid', 'Nightmare', 'Recurring', 'Vivid'];

const NewDream = () => {
  const navigate = useNavigate();
  const { addDream } = useDreams();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [vividness, setVividness] = useState(5);
  const [emotions, setEmotions] = useState([]);
  const [tags, setTags] = useState([]);
  const [dreamType, setDreamType] = useState('Normal');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = useCallback(() => {
    const e = {};
    if (!title.trim()) e.title = 'Title is required';
    if (description.trim().length < 20) e.description = 'Description must be at least 20 characters';
    return e;
  }, [title, description]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) { setErrors(v); return; }
    setErrors({});
    setSubmitting(true);
    try {
      await addDream({ title: title.trim(), description: description.trim(), vividness, emotions, tags, dreamType, date });
      toast.success('Entry saved successfully');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message || 'Failed to save entry');
    } finally { setSubmitting(false); }
  }, [title, description, vividness, emotions, tags, dreamType, date, validate, addDream, navigate]);

  return (
    <div className="w-full">
      <div className="max-w-3xl mx-auto px-6 py-10">
        
        <div className="mb-8 flex items-center justify-between animate-fade-in">
          <div>
            <h1 className="text-2xl font-semibold text-[var(--color-text-main)] tracking-tight mb-1">New Entry</h1>
            <p className="text-sm text-[var(--color-text-secondary)]">Record your dream details below.</p>
          </div>
          <button 
            onClick={() => navigate(-1)} 
            className="px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-surface)] transition-colors"
          >
            Cancel
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
          
          <div className="premium-card p-6 sm:p-8 space-y-6">
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-2 uppercase tracking-wider">Title</label>
              <input 
                type="text" value={title} onChange={(e) => setTitle(e.target.value)} 
                placeholder="Give your dream a title..." 
                className={`w-full px-4 py-3 text-sm ${errors.title ? 'border-[var(--color-danger)]' : ''}`} 
              />
              {errors.title && <p className="text-xs text-[var(--color-danger)] mt-1.5">{errors.title}</p>}
            </div>

            <div>
              <div className="flex justify-between items-end mb-2">
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider">Description</label>
                <span className="text-xs text-[var(--color-text-tertiary)]">{description.length} / 20 min</span>
              </div>
              <textarea 
                value={description} onChange={(e) => setDescription(e.target.value)} 
                placeholder="Write down the events, feelings, and people you remember..." rows={6} 
                className={`w-full px-4 py-3 text-sm resize-y ${errors.description ? 'border-[var(--color-danger)]' : ''}`} 
              />
              {errors.description && <p className="text-xs text-[var(--color-danger)] mt-1.5">{errors.description}</p>}
            </div>

            <div className="border-t border-[var(--color-border)] pt-6">
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-3 uppercase tracking-wider">Vividness ({vividness}/10)</label>
              <input 
                type="range" min="1" max="10" value={vividness} onChange={(e) => setVividness(Number(e.target.value))} 
                className="w-full h-1.5 bg-[var(--color-border)] rounded-full appearance-none cursor-pointer accent-[var(--color-primary)]"
              />
              <div className="flex justify-between text-xs text-[var(--color-text-tertiary)] mt-2">
                <span>Vague</span><span>Extremely Clear</span>
              </div>
            </div>
            
            <div className="border-t border-[var(--color-border)] pt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-3 uppercase tracking-wider">Emotions</label>
                <EmotionSelector selectedEmotions={emotions} onToggle={(em) => setEmotions(p => p.includes(em) ? p.filter(x => x !== em) : [...p, em])} />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-3 uppercase tracking-wider">Tags</label>
                <TagInput tags={tags} onAddTag={(t) => setTags(p => [...p, t])} onRemoveTag={(t) => setTags(p => p.filter(x => x !== t))} />
              </div>
            </div>

            <div className="border-t border-[var(--color-border)] pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-2 uppercase tracking-wider">Type</label>
                <select value={dreamType} onChange={(e) => setDreamType(e.target.value)} className="w-full px-4 py-2.5 text-sm cursor-pointer">
                  {DREAM_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-2 uppercase tracking-wider">Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-2.5 text-sm cursor-pointer" style={{ colorScheme: 'dark' }} />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button 
              type="submit" disabled={submitting} 
              className="px-6 py-2.5 rounded-lg bg-[var(--color-text-main)] text-[var(--color-app-bg)] text-sm font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {submitting ? <LoadingSpinner size="sm" /> : 'Save Entry'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default NewDream;
