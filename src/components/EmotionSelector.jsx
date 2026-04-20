import PropTypes from 'prop-types';

const EMOTIONS = [
  { name: 'Joy', emoji: '✨' },
  { name: 'Fear', emoji: '😨' },
  { name: 'Curiosity', emoji: '🔍' },
  { name: 'Sadness', emoji: '🌧' },
  { name: 'Excitement', emoji: '⚡' },
  { name: 'Confusion', emoji: '🌀' },
  { name: 'Peace', emoji: '🕊' },
  { name: 'Anger', emoji: '🔥' },
  { name: 'Love', emoji: '💫' },
  { name: 'Awe', emoji: '🌌' },
];

const EmotionSelector = ({ selectedEmotions, onToggle }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {EMOTIONS.map(({ name, emoji }) => {
        const isSelected = selectedEmotions.includes(name);
        return (
          <button
            key={name}
            type="button"
            onClick={() => onToggle(name)}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium
              transition-colors cursor-pointer border
              ${
                isSelected
                  ? 'bg-[var(--color-primary)]/10 border-[var(--color-primary)] text-[var(--color-primary)]'
                  : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-tertiary)] hover:text-[var(--color-text-main)]'
              }
            `}
          >
            <span className="text-sm">{emoji}</span>
            <span>{name}</span>
          </button>
        );
      })}
    </div>
  );
};

EmotionSelector.propTypes = {
  selectedEmotions: PropTypes.arrayOf(PropTypes.string).isRequired,
  onToggle: PropTypes.func.isRequired,
};

export { EMOTIONS };
export default EmotionSelector;
