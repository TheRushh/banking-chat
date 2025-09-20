import { Component }     from '@angular/core';
import { Router }        from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
  standalone: false
})
export class LoginPage {
  email = ''; pass = '';
  loading = false;
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  async submit() {
    this.loading = true;
    this.error   = '';
  
    this.auth.login(this.email, this.pass).subscribe({
      next:   () => {
        this.router.navigateByUrl('/chat', { replaceUrl: true });
        this.loading = false;
      },
      error:  err => {
        this.error   = 'Login failed';
        this.loading = false;
      }
    });
  }
}
