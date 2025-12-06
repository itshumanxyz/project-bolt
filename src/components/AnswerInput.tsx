import { useState } from 'react';
import { Send } from 'lucide-react';

interface AnswerInputProps {
  onSubmit: (answer: string) => void;
  disabled: boolean;
  hasPlayed: boolean;
}

export function AnswerInput({ onSubmit, disabled, hasPlayed }: AnswerInputProps) {
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim()) {
      onSubmit(answer.trim());
      setAnswer('');
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Type What You Heard
      </label>
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={disabled || !hasPlayed}
          placeholder={
            hasPlayed
              ? 'Type your answer here...'
              : 'Play the audio first to start typing'
          }
          className={`
            w-full px-5 py-4 pr-14 rounded-xl border-2
            text-lg transition-all duration-200
            ${
              disabled || !hasPlayed
                ? 'bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
            }
            outline-none
          `}
        />
        <button
          type="submit"
          disabled={disabled || !hasPlayed || !answer.trim()}
          className={`
            absolute right-2 top-1/2 -translate-y-1/2
            p-3 rounded-lg transition-all duration-200
            ${
              disabled || !hasPlayed || !answer.trim()
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
            }
          `}
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
      {!hasPlayed && (
        <p className="mt-2 text-sm text-gray-500">
          Listen to the audio first before typing your answer
        </p>
      )}
    </div>
  );
}
