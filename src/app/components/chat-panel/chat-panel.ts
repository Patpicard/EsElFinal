//ng generate component components/chat-panel,
// 
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute ,Router } from '@angular/router';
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
 private router = inject(Router);
 idActual = signal<string>(''); 


mensajes = computed(() => {
  const id = this.chatService.idActivo() ?? ''; //
  return this.chatService.getMensajesPorId(id); // 
});

  ngOnInit(): void {
   /* this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
     
       this.idActual.set(id); 
        this.cargarChat(id);
      }
    });

*/

this.route.paramMap.subscribe(params => {
    const id = params.get('id') || '';
    this.chatService.idActivo.set(id); //  
  });

  } 
  irALista() {
    // 1. Limpiamos el signal del servicio. 
    // Esto hará que 'esChatAbierto()' sea false y el CSS muestre la lista.
    this.chatService.idActivo.set(''); 

    // 2. Navegamos a la ruta base de chats
    this.router.navigate(['/chats']); 
  }
 
  nuevoMensaje = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  });

nombreContacto = computed(() => {
  const idDesdeElServicio = this.chatService.idActivo(); // <--- Miramos al servicio
  const listaChats = this.chatService.getChats();
  
  const chatEncontrado = listaChats.find(c => c.id === idDesdeElServicio);
  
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
      const id = this.chatService.idActivo(); 


  if (id && texto) {
    this.chatService.enviarMensaje(id, texto, 'usuario'); // Llamamos al servicio
    this.nuevoMensaje.reset(); // Limpiamos el input
  } else {
    console.error("No hay ID activo o el texto está vacío");
  }
}

  
}
}