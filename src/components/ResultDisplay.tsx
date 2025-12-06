import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { highlightDifferences } from '../utils/levenshtein';

interface ResultDisplayProps {
  status: 'correct' | 'close' | 'incorrect';
  message: string;
  correctAnswer: string;
  userAnswer?: string;
  similarity: number;
}

export function ResultDisplay({
  status,
  message,
  correctAnswer,
  userAnswer,
  similarity,
}: ResultDisplayProps) {
  const statusConfig = {
    correct: {
      icon: CheckCircle2,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      iconColor: 'text-green-600',
      titleColor: 'text-green-800',
    },
    close: {
      icon: AlertCircle,
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      iconColor: 'text-yellow-600',
      titleColor: 'text-yellow-800',
    },
    incorrect: {
      icon: XCircle,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      iconColor: 'text-red-600',
      titleColor: 'text-red-800',
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  const highlightedWords = userAnswer
    ? highlightDifferences(userAnswer, correctAnswer)
    : [];

  return (
    <div
      className={`
        w-full p-6 rounded-2xl border-2 ${config.bgColor} ${config.borderColor}
        animate-fadeIn
      `}
    >
      <div className="flex items-start space-x-4">
        <Icon className={`w-8 h-8 ${config.iconColor} flex-shrink-0 mt-1`} />
        <div className="flex-1 space-y-4">
          <div>
            <h3 className={`text-lg font-semibold ${config.titleColor} mb-1`}>
              {message}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>Accuracy:</span>
              <span className="font-semibold">{similarity.toFixed(1)}%</span>
            </div>
          </div>

          {status !== 'correct' && (
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Correct Answer:
                </p>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <p className="text-gray-900 text-lg flex flex-wrap gap-1">
                    {highlightedWords.map((word, index) => (
                      <span
                        key={index}
                        className={
                          word.isCorrect
                            ? 'text-green-700 font-medium'
                            : 'text-red-600 font-semibold bg-red-100 px-1 rounded'
                        }
                      >
                        {word.word}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              {userAnswer && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Your Answer:
                  </p>
                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <p className="text-gray-600 text-lg">{userAnswer}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {status === 'correct' && (
            <div className="bg-white p-4 rounded-lg border border-green-200">
              <p className="text-gray-900 text-lg font-medium">{correctAnswer}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
