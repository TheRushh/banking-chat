import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TransferPage } from './transfer.page';
import { TransferSuccessPage } from './transfer-success.page';

const routes: Routes = [
  {
    path: '',
    component: TransferPage,
  },
  { path: 'success', component: TransferSuccessPage }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransferPageRoutingModule {}
