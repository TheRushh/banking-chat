import { NgModule }     from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule }  from '@angular/forms';
import { IonicModule }  from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { ChatPage }     from './chat.page';
import { ChatService } from './chat.service';

@NgModule({
  declarations: [ChatPage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild([{ path: '', component: ChatPage }])
  ],
  providers: [ChatService]
})
export class ChatModule {}
