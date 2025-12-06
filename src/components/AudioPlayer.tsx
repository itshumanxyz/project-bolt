import { Volume2, RotateCcw, Loader2 } from 'lucide-react';

interface AudioPlayerProps {
  onPlay: () => void;
  onReplay: () => void;
  isPlaying: boolean;
  isLoading: boolean;
  hasPlayed: boolean;
}

export function AudioPlayer({ onPlay, onReplay, isPlaying, isLoading, hasPlayed }: AudioPlayerProps) {
  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
      <div className="flex flex-col items-center space-y-6">
        <div className="flex items-center space-x-3">
          <Volume2 className="w-6 h-6 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-800">Listen Carefully</h2>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={onPlay}
            disabled={isLoading || isPlaying}
            className={`
              relative flex items-center justify-center w-20 h-20 rounded-full
              transition-all duration-300 transform
              ${
                isLoading || isPlaying
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 hover:scale-105 shadow-lg hover:shadow-xl'
              }
            `}
          >
            {isLoading ? (
              <Loader2 className="w-10 h-10 text-white animate-spin" />
            ) : isPlaying ? (
              <div className="flex space-x-1">
                <div className="w-1 h-8 bg-white rounded-full animate-pulse"></div>
                <div className="w-1 h-8 bg-white rounded-full animate-pulse delay-75"></div>
                <div className="w-1 h-8 bg-white rounded-full animate-pulse delay-150"></div>
              </div>
            ) : (
              <svg
                className="w-10 h-10 text-white ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {hasPlayed && (
            <button
              onClick={onReplay}
              disabled={isLoading || isPlaying}
              className={`
                flex items-center justify-center w-14 h-14 rounded-full
                transition-all duration-300
                ${
                  isLoading || isPlaying
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-blue-600 hover:bg-blue-50 shadow-md hover:shadow-lg'
                }
              `}
              title="Replay"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
          )}
        </div>

        <p className="text-sm text-gray-600 text-center max-w-sm">
          {isPlaying
            ? 'Playing audio...'
            : hasPlayed
            ? 'Click replay to listen again'
            : 'Click the play button to start'}
        </p>
      </div>
    </div>
  );
}
