import React from 'react';
import { X } from 'lucide-react';
import type { ShowToast } from './toast';
import { Tip } from './components';
import { cn } from './format';

/**
 * Empties the prompt in one click. A toast offers Undo, so a long prompt is never lost by mistake.
 * `variant="corner"` is the small × inside the desktop prompt box; `"chip"` is the phone's labelled button.
 */
export function PromptClear({ prompt, setPrompt, showToast, field, variant = 'corner' }: {
  prompt: string;
  setPrompt: (value: string) => void;
  showToast: ShowToast;
  field?: React.RefObject<HTMLTextAreaElement | null>;
  variant?: 'corner' | 'chip';
}) {
  if (!String(prompt || '').trim()) return null;
  const clear = () => {
    const previous = String(prompt);
    setPrompt('');
    field?.current?.focus();
    showToast('Prompt cleared', 'default', { group: 'prompt-cleared', action: { label: 'Undo', onClick: () => setPrompt(previous) } });
  };
  if (variant === 'chip') {
    return <button type="button" className="phone-compose-recent phone-compose-clear" onClick={clear}><X size={15} /> Clear</button>;
  }
  return (
    <Tip content="Clear the prompt">
      <button type="button" className={cn('icon-button', 'prompt-clear')} aria-label="Clear the prompt" onClick={clear}>
        <X size={14} />
      </button>
    </Tip>
  );
}
