import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TransferPage } from './transfer.page';
import { TransferPageRoutingModule } from './transfer-routing.module';
import { TransferSuccessPage } from './transfer-success.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    TransferPageRoutingModule
  ],
  declarations: [TransferPage, TransferSuccessPage]
})
export class TransferModule {}
