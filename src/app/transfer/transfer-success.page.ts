import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-transfer-success',
  templateUrl: './transfer-success.page.html',
  styleUrls: ['./transfer-success.page.scss'],
  standalone: false
})
export class TransferSuccessPage implements OnInit {
  fromAccount = '';
  toAccount   = '';
  amount      = 0;
  when        = new Date().toISOString();

  constructor(private router: Router) {}

  ngOnInit() {
    const nav = this.router.getCurrentNavigation();
    const st  = (nav?.extras.state ?? {}) as any;

    this.fromAccount = st.fromAccount ?? '';
    this.toAccount   = st.toAccount   ?? '';
    this.amount      = st.amount     ?? 0;
    this.when        = st.when        ?? new Date().toISOString();
  }

  last4(num: string) { return num?.slice(-4) ?? ''; }

  done() {
    // Back to chat, conversation is preserved
    this.router.navigateByUrl('/chat', { replaceUrl: true, state: {
      transferSuccess: true,
      fromAccount: this.fromAccount,
      toAccount: this.toAccount,
      amount: this.amount
    } });
  }

  makeAnother() {
    // Go back to transfer form pre-filled with the same accounts
    this.router.navigateByUrl('/transfer', {
      state: {
        fromAccount: this.fromAccount,
        toAccount:   this.toAccount
      }
    });
  }
}
