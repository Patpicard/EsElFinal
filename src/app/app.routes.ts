import { Component } from '@angular/core';

import { Routes } from '@angular/router';
import { ChatComponent } from './components/chat-panel/chat-panel';
/*
export const routes: Routes = [
  { path: 'chats/:id', component: ChatComponent },
  { path: '', redirectTo: '/chats/1', pathMatch: 'full' } // Redirige al primer escritor por defecto
];
*/
@Component({
  template: '<div style="padding: 20px; text-align: center;"><h3>Elegí un escritor para chatear</h3></div>',
  standalone: true
})
class InicioComponent {}

export const routes: Routes = [
  { path: 'chats', component: InicioComponent }, //  
  { path: 'chats/:id', component: ChatComponent },
  { path: '', redirectTo: 'chats', pathMatch: 'full' }
];