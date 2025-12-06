export function levenshteinDistance(str1: string, str2: string): number {
  const len1 = str1.length;
  const len2 = str2.length;
  const matrix: number[][] = [];

  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[len1][len2];
}

export function calculateSimilarity(str1: string, str2: string): number {
  const normalizedStr1 = str1.toLowerCase().trim();
  const normalizedStr2 = str2.toLowerCase().trim();

  const distance = levenshteinDistance(normalizedStr1, normalizedStr2);
  const maxLength = Math.max(normalizedStr1.length, normalizedStr2.length);

  if (maxLength === 0) return 100;

  const similarity = ((maxLength - distance) / maxLength) * 100;
  return Math.round(similarity * 100) / 100;
}

export function checkAnswer(userAnswer: string, correctAnswer: string) {
  const normalizedUser = userAnswer.toLowerCase().trim();
  const normalizedCorrect = correctAnswer.toLowerCase().trim();

  if (normalizedUser === normalizedCorrect) {
    return {
      status: 'correct' as const,
      similarity: 100,
      message: 'Perfect! Your answer is correct!',
    };
  }

  const similarity = calculateSimilarity(userAnswer, correctAnswer);

  if (similarity >= 85) {
    return {
      status: 'close' as const,
      similarity,
      message: "You're very close! Here's the correct answer:",
    };
  }

  return {
    status: 'incorrect' as const,
    similarity,
    message: 'Not quite right. The correct answer is:',
  };
}

export function highlightDifferences(userAnswer: string, correctAnswer: string): Array<{ word: string; isCorrect: boolean }> {
  const userWords = userAnswer.toLowerCase().trim().split(/\s+/);
  const correctWords = correctAnswer.toLowerCase().trim().split(/\s+/);

  const result: Array<{ word: string; isCorrect: boolean }> = [];
  const maxLength = Math.max(userWords.length, correctWords.length);

  for (let i = 0; i < maxLength; i++) {
    const userWord = userWords[i] || '';
    const correctWord = correctWords[i] || '';

    if (userWord === correctWord) {
      result.push({ word: correctWord, isCorrect: true });
    } else if (correctWord) {
      result.push({ word: correctWord, isCorrect: false });
    }
  }

  return result;
}
