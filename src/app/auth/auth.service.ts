import { Injectable }         from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Router }             from '@angular/router';
import { BehaviorSubject }    from 'rxjs';
import { tap }                from 'rxjs/operators';
import { Preferences }        from '@capacitor/preferences';

interface LoginResponse { access_token: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _token$ = new BehaviorSubject<string|null>(null);
  public  token$  = this._token$.asObservable();

  constructor(
    private http:   HttpClient,
    private router: Router,
  ) {
    Preferences.get({ key: 'auth_token' }).then(r => {
      if (r.value) this._token$.next(r.value);
    });
  }

  login(email: string, password: string) {
    return this.http
      .post<LoginResponse>('/auth/login', { email, password })
      .pipe(
        tap(async res => {
          await Preferences.set({ key: 'auth_token', value: res.access_token });
          this._token$.next(res.access_token);
        })
      );
  }

  async logout() {
    await Preferences.remove({ key: 'auth_token' });
    this._token$.next(null);
    this.router.navigateByUrl('/auth/login');
  }

  get isLoggedIn(): boolean {
    return !!this._token$.value;
  }
  get token(): string|null {
    return this._token$.value;
  }
}
