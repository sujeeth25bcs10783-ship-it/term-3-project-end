import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';

const DreamCard = ({ dream }) => {
  const navigate = useNavigate();
  const { id, title, description, date, emotions, dreamType = 'Normal' } = dream;

  const displayDate = new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const excerpt = description ? (description.length > 120 ? description.substring(0, 120) + '...' : description) : '';

  return (
    <div
      onClick={() => navigate(`/journal/${id}`)}
      className="premium-card premium-card-hover p-5 cursor-pointer flex flex-col sm:flex-row gap-5"
    >
      {/* Left Column: Date & Type */}
      <div className="sm:w-32 shrink-0 flex flex-col sm:border-r border-[var(--color-border)] pr-4">
        <span className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">{displayDate}</span>
        <span className="text-xs text-[var(--color-text-tertiary)]">{dreamType}</span>
      </div>

      {/* Right Column: Content */}
      <div className="flex-1">
        <h3 className="text-base font-semibold text-[var(--color-text-main)] mb-2 tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
          {excerpt}
        </p>
        
        {/* Tags */}
        {(emotions || []).length > 0 && (
          <div className="flex flex-wrap gap-2">
            {emotions.slice(0, 4).map((emotion) => (
              <span key={emotion} className="clean-tag">
                {emotion}
              </span>
            ))}
            {(emotions || []).length > 4 && (
              <span className="clean-tag border-transparent text-[var(--color-text-tertiary)]">
                +{(emotions || []).length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

DreamCard.propTypes = { dream: PropTypes.object.isRequired };

export default DreamCard;
