export interface TTSState {
  status: 'idle' | 'loading' | 'playing' | 'paused';
  progress: number;
  currentText: string;
}

// 模拟 TTS 服务，实际接口由后端实现
class TTSService {
  private onStateChange: ((state: TTSState) => void) | null = null;
  private timer: any = null;
  private state: TTSState = { status: 'idle', progress: 0, currentText: '' };

  subscribe(callback: (state: TTSState) => void) {
    this.onStateChange = callback;
    return () => { this.onStateChange = null; };
  }

  private updateState(newState: Partial<TTSState>) {
    this.state = { ...this.state, ...newState };
    if (this.onStateChange) {
      this.onStateChange(this.state);
    }
  }

  async play(text: string) {
    this.stop();
    this.updateState({ status: 'loading', progress: 0, currentText: text });
    
    // 模拟网络请求延迟
    await new Promise(resolve => setTimeout(resolve, 500));
    
    this.updateState({ status: 'playing' });
    
    // 模拟播放进度 (每个字符约 150ms)
    const duration = Math.max(text.length * 150, 2000); 
    const interval = 100;
    let elapsed = 0;
    
    this.timer = setInterval(() => {
      elapsed += interval;
      const progress = Math.min(100, (elapsed / duration) * 100);
      this.updateState({ progress });
      
      if (progress >= 100) {
        this.stop();
      }
    }, interval);
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.updateState({ status: 'idle', progress: 0 });
  }
}

export const ttsService = new TTSService();
