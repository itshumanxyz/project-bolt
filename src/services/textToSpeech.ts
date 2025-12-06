export class TextToSpeechService {
  private synthesis: SpeechSynthesis;
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    this.synthesis = window.speechSynthesis;
  }

  speak(text: string, rate: number = 0.9): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.currentUtterance) {
        this.synthesis.cancel();
      }

      this.currentUtterance = new SpeechSynthesisUtterance(text);

      this.currentUtterance.lang = 'en-US';
      this.currentUtterance.rate = rate;
      this.currentUtterance.pitch = 1;
      this.currentUtterance.volume = 1;

      const voices = this.synthesis.getVoices();
      const englishVoice = voices.find(voice =>
        voice.lang.startsWith('en') && voice.name.includes('Google')
      ) || voices.find(voice => voice.lang.startsWith('en'));

      if (englishVoice) {
        this.currentUtterance.voice = englishVoice;
      }

      this.currentUtterance.onend = () => {
        this.currentUtterance = null;
        resolve();
      };

      this.currentUtterance.onerror = (event) => {
        this.currentUtterance = null;
        reject(event.error);
      };

      this.synthesis.speak(this.currentUtterance);
    });
  }

  stop(): void {
    if (this.synthesis.speaking) {
      this.synthesis.cancel();
    }
    this.currentUtterance = null;
  }

  isSpeaking(): boolean {
    return this.synthesis.speaking;
  }
}

export const ttsService = new TextToSpeechService();
