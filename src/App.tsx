import { useState, useEffect } from 'react';
import { Headphones, RefreshCw } from 'lucide-react';
import { LevelSelector } from './components/LevelSelector';
import { AudioPlayer } from './components/AudioPlayer';
import { AnswerInput } from './components/AnswerInput';
import { ResultDisplay } from './components/ResultDisplay';
import { Level, generateSentence } from './services/sentenceGenerator';
import { ttsService } from './services/textToSpeech';
import { checkAnswer } from './utils/levenshtein';

function App() {
  const [selectedLevel, setSelectedLevel] = useState<Level>('A1-A2');
  const [currentSentence, setCurrentSentence] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [result, setResult] = useState<{
    status: 'correct' | 'close' | 'incorrect';
    message: string;
    similarity: number;
    userAnswer: string;
  } | null>(null);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  const handleGenerateNewSentence = async () => {
    setIsGenerating(true);
    setResult(null);
    setHasPlayed(false);

    try {
      const sentence = await generateSentence(selectedLevel);
      setCurrentSentence(sentence);
    } catch (error) {
      console.error('Error generating sentence:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePlay = async () => {
    if (!currentSentence) {
      await handleGenerateNewSentence();
      return;
    }

    setIsPlaying(true);
    try {
      await ttsService.speak(currentSentence);
      setHasPlayed(true);
    } catch (error) {
      console.error('Error playing audio:', error);
    } finally {
      setIsPlaying(false);
    }
  };

  const handleReplay = async () => {
    setIsPlaying(true);
    try {
      await ttsService.speak(currentSentence);
    } catch (error) {
      console.error('Error playing audio:', error);
    } finally {
      setIsPlaying(false);
    }
  };

  const handleSubmitAnswer = (userAnswer: string) => {
    const checkResult = checkAnswer(userAnswer, currentSentence);
    setResult({
      ...checkResult,
      userAnswer,
    });
  };

  const handleLevelChange = (level: Level) => {
    setSelectedLevel(level);
    setCurrentSentence('');
    setResult(null);
    setHasPlayed(false);
  };

  const handleNewQuestion = () => {
    setResult(null);
    setHasPlayed(false);
    handleGenerateNewSentence();
  };

  useEffect(() => {
    handleGenerateNewSentence();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <Headphones className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">
              English Listening Practice
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Improve your English listening skills with AI-powered exercises
          </p>
        </header>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
            <LevelSelector
              selectedLevel={selectedLevel}
              onLevelChange={handleLevelChange}
              disabled={isGenerating || isPlaying}
            />

            <div className="border-t border-gray-200 pt-6">
              <AudioPlayer
                onPlay={handlePlay}
                onReplay={handleReplay}
                isPlaying={isPlaying}
                isLoading={isGenerating}
                hasPlayed={hasPlayed}
              />
            </div>

            <div className="border-t border-gray-200 pt-6">
              <AnswerInput
                onSubmit={handleSubmitAnswer}
                disabled={isPlaying || isGenerating || result !== null}
                hasPlayed={hasPlayed}
              />
            </div>
          </div>

          {result && (
            <div className="animate-fadeIn">
              <ResultDisplay
                status={result.status}
                message={result.message}
                correctAnswer={currentSentence}
                userAnswer={result.userAnswer}
                similarity={result.similarity}
              />

              <div className="mt-4 flex justify-center">
                <button
                  onClick={handleNewQuestion}
                  disabled={isGenerating}
                  className={`
                    flex items-center space-x-2 px-6 py-3 rounded-xl
                    font-semibold transition-all duration-200
                    ${
                      isGenerating
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl transform hover:scale-105'
                    }
                  `}
                >
                  <RefreshCw className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
                  <span>Try New Sentence</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>
            Powered by{' '}
            <a
              href="https://groq.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Groq AI
            </a>{' '}
            and Web Speech API
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
