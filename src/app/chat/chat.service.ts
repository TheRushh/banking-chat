// src/app/chat/chat.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { timer, of }  from 'rxjs';
import {
  switchMap,
  expand,
  takeWhile,
  catchError
} from 'rxjs/operators';

export interface ChatResponse {
  sessionId: string;
  reply:     string;
  done:      boolean;
  action?: string;
  data?: any;
}

@Injectable({ providedIn: 'root' })
export class ChatService {
  constructor(private http: HttpClient) {}

  sendWithRetry(message: string, sessionId?: string) {
    return this.http
      .post<ChatResponse>('/chat', { message, sessionId })
      .pipe(
        expand(res =>
          res.done
            ? of(res) // we’re done, re-emit and complete
            : timer(1000).pipe(
                switchMap(() =>
                  this.http.post<ChatResponse>('/chat', {
                    message,
                    sessionId: res.sessionId
                  })
                )
              )
        ),
        takeWhile(res => !res.done, true),
        catchError(err => {
          console.error('Chat polling error', err);
          throw err;
        })
      );
  }
}
