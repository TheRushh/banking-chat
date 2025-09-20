import { Injectable }       from '@angular/core';
import {
  CanActivate, Router
} from '@angular/router';
import { Preferences } from '@capacitor/preferences';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}
  async canActivate(): Promise<boolean> {
    const { value: jwt } = await Preferences.get({ key: 'auth_token' });
    if (!jwt) {
      this.router.navigateByUrl('/auth/login', { replaceUrl: true });
      return false;
    }
    return true;
  }
}
