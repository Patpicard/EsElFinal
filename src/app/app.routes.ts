

import { Routes } from '@angular/router';
import { ChatComponent } from './components/chat-panel/chat-panel';

export const routes: Routes = [
  { path: 'chats/:id', component: ChatComponent },
  { path: '', redirectTo: '/chats/1', pathMatch: 'full' } // Redirige al primer escritor por defecto
];