//ng generate component components/chat-panel,
// 
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Mensaje } from '../../interfaces/mensaje';
import { ChatService } from '../../services/chat'; 

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat',
  standalone: true,  
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './chat-panel.html',
  styleUrl: './chat-panel.css'
})
export class ChatComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private chatService = inject(ChatService);
 
 idActual = signal<string>(''); 
  mensajes = computed(() => {
  
  const id = this.idActual(); 
  return this.chatService.historial()[id] || [];
});
  
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
     
       this.idActual.set(id); 
        this.cargarChat(id);
      }
    });
  } 

 
  nuevoMensaje = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  });

 nombreContacto = computed(() => {
  const listaChats = this.chatService.getChats();
  const chatEncontrado = listaChats.find(c => c.id === this.idActual());
  return chatEncontrado ? chatEncontrado.nombre : 'Escritor';
});

  cargarChat(id: string) {
    this.idActual.set(id); 
   // this.mensajes = this.chatService.getMensajesPorId(id); 
    //this.nombreContacto = "Contacto " + id; 
  }
enviarMensaje() {
  if (this.nuevoMensaje.valid) {
    const texto = this.nuevoMensaje.value;
     
    this.chatService.enviarMensaje(this.idActual(), texto, 'usuario');
 
     //this.mensajes = this.chatService.getMensajesPorId(this.idActual());
    this.nuevoMensaje.reset();
 
  }
}
}