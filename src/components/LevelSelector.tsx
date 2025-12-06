import { Level } from '../services/sentenceGenerator';

interface LevelSelectorProps {
  selectedLevel: Level;
  onLevelChange: (level: Level) => void;
  disabled?: boolean;
}

export function LevelSelector({ selectedLevel, onLevelChange, disabled }: LevelSelectorProps) {
  const levels: Array<{ value: Level; label: string; description: string }> = [
    {
      value: 'A1-A2',
      label: 'Beginner',
      description: 'Basic vocabulary and simple sentences',
    },
    {
      value: 'B1-B2',
      label: 'Intermediate',
      description: 'More complex grammar and vocabulary',
    },
    {
      value: 'C1-C2',
      label: 'Advanced',
      description: 'Sophisticated language and structures',
    },
  ];

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Select Your Level
      </label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {levels.map((level) => (
          <button
            key={level.value}
            onClick={() => onLevelChange(level.value)}
            disabled={disabled}
            className={`
              relative p-4 rounded-xl border-2 transition-all duration-200
              ${
                selectedLevel === level.value
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            <div className="text-left">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-gray-900">{level.label}</span>
                <span className="text-xs font-mono text-gray-500">{level.value}</span>
              </div>
              <p className="text-sm text-gray-600">{level.description}</p>
            </div>
            {selectedLevel === level.value && (
              <div className="absolute top-3 right-3 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <svg
                  className="w-3 h-3 text-white"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
