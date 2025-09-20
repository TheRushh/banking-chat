import { Component, OnInit }      from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router }                 from '@angular/router';
import { AccountsService, SimpleAccount } from '../services/accounts.service';

@Component({
  selector: 'app-transfer',
  templateUrl: './transfer.page.html',
  styleUrls:   ['./transfer.page.scss'],
  standalone: false
})
export class TransferPage implements OnInit {
  form!: FormGroup;
  accounts: SimpleAccount[] = [];

  constructor(
    private fb:      FormBuilder,
    private acctSvc: AccountsService,
    private router:  Router,
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      fromAccount: [null, Validators.required],
      toAccount:   [null, Validators.required],
      amount:      [null, [Validators.required, Validators.min(0.01)]],
    });

    this.acctSvc.listAccounts().subscribe({
      next: accts => this.accounts = accts,
      error: err  => console.error('could not load accounts', err)
    });

    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras.state as {
      fromAccount?: string;
      toAccount?:   string;
      amount?:      number;
    } ?? {};

    if (state.fromAccount || state.toAccount || state.amount) {
      this.form.patchValue({
        fromAccount: state.fromAccount ?? null,
        toAccount:   state.toAccount   ?? null,
        amount:      state.amount      ?? null,
      });
    }
  }

  last4(acct: SimpleAccount) {
    return acct.accountNumber.slice(-4);
  }

  async submit() {
    if (this.form.invalid) return;
    const { fromAccount, toAccount, amount } = this.form.value;
    try {
      await this.acctSvc.transfer(fromAccount, toAccount, +amount).toPromise();
      this.router.navigate(['transfer', 'success'], {
        replaceUrl: true,
        state: {
          fromAccount: fromAccount,
          toAccount:   toAccount,
          amount:      amount,
          when:        new Date().toISOString(),
        }
      });
    } catch (e) {
      console.error('transfer failed', e);
    }
  }

  cancel() {
    this.router.navigateByUrl('/chat', { replaceUrl: true });
  }
}
