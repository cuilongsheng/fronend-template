export class Reconnector {
  private attempts = 0;

  // 连接成功
  reset() {
    this.attempts = 0;
  }

  // 连接失败
  nextDelay() {
    const base  = 1000;
    const max = 30000;

    const exp = Math.min(base * 2 ** this.attempts, max);
    const jitter = Math.random() * exp * 0.3;
    
    this.attempts++;
    return exp - jitter;
  }
}