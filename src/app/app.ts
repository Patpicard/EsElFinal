import { Component, signal, OnInit, inject ,computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router'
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
 protected idActual = signal<string>('');
 private route = inject(ActivatedRoute); 
private chatService = inject(ChatService);
  
  listaEscritores: Chat[] = [];
    esChatAbierto = computed(() => this.chatService.idActivo() !== '');
  ngOnInit() {
    // Cargamos los escritores al iniciar la app 
    this.listaEscritores = this.chatService.getChats();
    this.route.paramMap.subscribe(params => {
    this.idActual.set(params.get('id') || '');

  });
  }
}