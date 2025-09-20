import { Component, ViewChild, ElementRef } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Keyboard } from '@capacitor/keyboard';
import { ChatResponse, ChatService } from './chat.service';
import { SpeechService } from '../services/speech.service';
import { Router } from '@angular/router';

interface Message { text: string; from: 'user'|'bot'; }

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: false
})
export class ChatPage {
  @ViewChild('scrollContainer', { static: false }) private scroller!: ElementRef;
  messages: Message[] = [];
  timestamps: Date[] = [];
  draft = '';
  typing = false;
  listening = false;
  recording = false;
  private onPartial = (matches: string[]) => {
    // update input field with the first partial match
    if (matches.length) {
      this.draft = matches[0];
      this.scrollToBottom();
    }
  };
  private LOADER = '…fetching your answer…';

  constructor(
    private chat: ChatService,
    private speech: SpeechService,
    private router: Router
  ) {}

  ngOnInit() {
    this.checkTransferReturn();
  }
  ionViewWillEnter() {
    // when navigating back from Transfer, Angular might reuse the component
    this.checkTransferReturn();
  }

  private checkTransferReturn() {
    const s: any = history.state;
    if (s?.transferSuccess) {
      const msg = `✅ Transfer of $${(+s.amount).toFixed(2)} from ••••${String(s.fromAccount).slice(-4)} to ••••${String(s.toAccount).slice(-4)} completed successfully.`;
      this.messages.push({ text: msg, from: 'bot' });
      this.timestamps.push(new Date());
      this.scrollToBottom();

      // clear the state so it doesn’t re-add on other navigations
      history.replaceState({}, document.title);
    }
}

  private scrollToBottom() {
    setTimeout(() => {
      this.scroller.nativeElement.scrollTop = this.scroller.nativeElement.scrollHeight;
    }, 50);
  }

  async onMic() {
    if (this.listening) {
      await this.speech.stopListening();
      this.listening = false;
      return;
    }
    this.listening = true;
    try {
      const text = await this.speech.startListening('en-US');
      this.draft = text;
    } catch (e) {
      console.error(e);
    } finally {
      this.listening = false;
    }
  }

  async send() {
    const text = this.draft.trim();
    if (!text) return;

    this.messages.push({ text, from: 'user' });
    this.timestamps.push(new Date());
    this.draft = '';
    this.typing = true;
    this.scrollToBottom();

    const loaderTimer = setTimeout(() => {
      this.messages.push({ text: this.LOADER, from: 'bot' });
      this.timestamps.push(new Date());
      this.scrollToBottom();
    });

    try {
      const final = await lastValueFrom(
        this.chat.sendWithRetry(text)
      );
      console.log(final);

      clearTimeout(loaderTimer);
      const idx = this.messages.indexOf(this.LOADER as any);
      if (idx === -1) {
        this.messages.splice(idx, 1);
        this.timestamps.splice(idx, 1);
      }

      if (final.done) {
        let payload: any;
        try { payload = JSON.parse(final.reply); } catch { /* not JSON */ }

        if (payload?.action) {
            switch (payload.action) {
              case 'goto_transfer':
                this.router.navigate(
                  ['/transfer'],
                  { state: { ...payload.data, sessionId: final.sessionId } }
                );
            }
        } else {
            this.messages.push({ text: final.reply, from: 'bot' });
            this.timestamps.push(new Date());
            this.scrollToBottom();
        }
      }

    } finally {
      this.typing = false;
    //   Keyboard?.hide();
    }
  }
}
