import { useState, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';

const TagInput = ({ tags, onAddTag, onRemoveTag }) => {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const tag = inputValue.trim().toLowerCase();
        if (tag && !tags.includes(tag)) {
          onAddTag(tag);
          setInputValue('');
        }
      }
    },
    [inputValue, tags, onAddTag]
  );

  return (
    <div>
      <div
        className="flex flex-wrap gap-2 p-2 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] focus-within:border-[var(--color-primary)] focus-within:ring-1 focus-within:ring-[var(--color-primary)] transition-all cursor-text min-h-[44px]"
        onClick={() => inputRef.current?.focus()}
      >
        {tags.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-1 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-md px-2 py-1 text-xs text-[var(--color-text-main)]"
          >
            {tag}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRemoveTag(tag);
              }}
              className="text-[var(--color-text-tertiary)] hover:text-[var(--color-danger)] transition-colors ml-1"
            >
              ×
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length === 0 ? 'Type and press Enter...' : 'Add more...'}
          className="flex-1 min-w-[120px] bg-transparent outline-none text-sm text-[var(--color-text-main)] placeholder:text-[var(--color-text-tertiary)] px-1 border-none shadow-none focus:ring-0"
        />
      </div>
    </div>
  );
};

TagInput.propTypes = {
  tags: PropTypes.arrayOf(PropTypes.string).isRequired,
  onAddTag: PropTypes.func.isRequired,
  onRemoveTag: PropTypes.func.isRequired,
};

export default TagInput;
