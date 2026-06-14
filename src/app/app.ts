import { Component, signal, OnInit, inject  } from '@angular/core';

import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ChatService } from './services/chat'; 
import { Chat } from './interfaces/chat';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
 imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

 


export class App implements OnInit {
  protected readonly title = signal('EsElFinal');
 
private chatService = inject(ChatService);
  
  listaEscritores: Chat[] = [];

  ngOnInit() {
    // Cargamos los escritores al iniciar la app 
    this.listaEscritores = this.chatService.getChats();
  }
}