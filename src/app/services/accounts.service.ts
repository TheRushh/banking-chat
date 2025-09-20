import { Injectable }      from '@angular/core';
import { HttpClient }      from '@angular/common/http';
import { Observable }      from 'rxjs';

export interface SimpleAccount {
  type:          string;
  balance:       number;
  accountNumber: string;
}

@Injectable({ providedIn: 'root' })
export class AccountsService {
  constructor(private http: HttpClient) {}

  listAccounts(): Observable<SimpleAccount[]> {
    return this.http.get<SimpleAccount[]>('/accounts');
  }

  transfer(
    fromAccount: string,
    toAccount:   string,
    amount:      number
  ): Observable<void> {
    return this.http.post<void>('/accounts/transfer', {
      fromAccount,
      toAccount,
      amount
    });
  }
}
