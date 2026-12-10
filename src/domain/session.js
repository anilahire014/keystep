export class TypingSession {
  constructor(prompt, duration = null) {
    this.characters = Array.from(prompt);
    this.duration = duration;
    this.position = 0;
    this.started = null;
    this.ended = null;
    this.error = false;
    this.firstAttempts = [];
  }

  get expected() {
    return this.characters[this.position];
  }

  type(key, now) {
    if (this.ended !== null || this.tick(now)) return;
    this.started ??= now;
    const correct = key === this.expected;
    this.firstAttempts[this.position] ??= { key: this.expected, correct };
    this.error = !correct;
    if (correct) this.position++;
    if (this.position === this.characters.length) this.ended = now;
  }

  backspace() {
    if (this.ended !== null) return;
    if (this.error) {
      this.error = false;
    } else {
      this.position = Math.max(0, this.position - 1);
    }
  }

  tick(now) {
    if (this.ended !== null) return true;
    if (this.started !== null && this.duration && now - this.started >= this.duration * 1000) {
      this.ended = this.started + this.duration * 1000;
    }
    return this.ended !== null;
  }

  metrics(now) {
    const elapsed = this.started === null ? 0 : ((this.ended ?? now) - this.started) / 1000;
    const attempts = this.firstAttempts.length;
    const correct = this.firstAttempts.filter(attempt => attempt.correct).length;
    const exactWpm = elapsed >= 1 ? this.position * 12 / elapsed : 0;
    return {
      elapsed,
      wpm: Math.round(exactWpm),
      exactWpm,
      accuracy: attempts ? Math.round(correct * 100 / attempts) : null,
      attempts,
      correct
    };
  }
}
