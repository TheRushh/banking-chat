// src/app/interceptors/jwt.interceptor.ts
import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from '@angular/common/http';
import { from, Observable } from 'rxjs';
import { switchMap }        from 'rxjs/operators';
import { Preferences }      from '@capacitor/preferences';
import { environment }      from '../../environments/environment';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  intercept(
    originalReq: HttpRequest<any>,
    next:        HttpHandler
  ): Observable<HttpEvent<any>> {
    // 1) Build the absolute URL
    let url = originalReq.url;
    if (!/^https?:\/\//i.test(url)) {
      url = environment.apiUrl + originalReq.url;
    }

    // 2) Grab the token from Preferences (async) 
    return from(Preferences.get({ key: 'auth_token' })).pipe(
      switchMap(pref => {
        const token = pref.value;

        // 3) Clone & add the header if we actually got a token
        const headers = token
          ? originalReq.headers.set('Authorization', `Bearer ${token}`)
          : originalReq.headers;

        const authReq = originalReq.clone({ url, headers });
        return next.handle(authReq);
      })
    );
  }
}
