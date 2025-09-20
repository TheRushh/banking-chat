import { Injectable } from '@angular/core';
import type { PluginListenerHandle } from '@capacitor/core';
import { SpeechRecPlugin } from 'speechrec/src';

@Injectable({ providedIn: 'root' })
export class SpeechService {
  /** Check iOS speech permission */
  async hasPermission(): Promise<boolean> {
    const { granted } = await SpeechRecPlugin.checkPermission();
    return granted;
  }

  /** Request iOS speech permission */
  async requestPermission(): Promise<boolean> {
    const { granted } = await SpeechRecPlugin.requestPermission();
    return granted;
  }

  /**
   * Start listening & return final transcript when user stops speaking.
   * Does *not* emit partial results.
   */
  async startListening(locale = 'en-US'): Promise<string> {
    // ensure permissions
    if (!await this.hasPermission()) {
      const ok = await this.requestPermission();
      if (!ok) throw new Error('Microphone / speech permission denied');
    }

    // call the plugin & await the final `"value"`
    const { value } = await SpeechRecPlugin.startListening({ locale });
    return value;
  }

  /** Stop listening early (if you need to) */
  async stopListening(): Promise<void> {
    await SpeechRecPlugin.stopListening();
  }
}
