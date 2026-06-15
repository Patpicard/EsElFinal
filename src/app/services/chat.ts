import { Injectable, signal } from '@angular/core';
import { Mensaje } from '../interfaces/mensaje'; 
import { Chat } from '../interfaces/chat';

@Injectable({
  providedIn: 'root' // Singleton: disponible en toda la app [3, 4]
})
export class ChatService {
   protected microrrelatos: string[] = [
  "Cuando desperté, el dinosaurio todavía estaba allí",
  "Me desperté recién afeitado",
  "No se enamoró de ella, sino de su sombra. La iba a visitar al alba, cuando su amada era más larga.",
  "Estiró sus brazos para desperezarse, pero se desesperó.",
  "Cuando despertó, el escritor ya no estaba allí.",
  "Fué fácil derrotar al monstruo extraterrestre. Le arrojaron a sus fauces una llave Alien.",
  "Solterón cannibal busca mujer de buen gusto.",
  "Era tan avaro que ni al morir, las cosas le cobraron sentido.",
  "Compré jabón suelto, y se me escapó.",
  "El que dijo que los libros no muerden, nunca abrió uno bueno.",
  "Lo vio con su viuda",
  "Venía de relación en relación, hasta su vínculo con el hombre dragón, le quemó la cabeza."
];
  // Array de chats con los escritores solicitados 
  private chats: Chat[] = [
    { id: '1', nombre: 'Marco Denevi', estado: 'online', avatar: 'angine.jpg' },
    { id: '2', nombre: 'Jorge Luis Borges', estado: 'última vez visto: ayer', avatar: 'angine.jpg' },
    { id: '3', nombre: 'Augusto Monterroso', estado: 'online', avatar: 'angine.jpg' },
    { id: '4', nombre: 'Julio Cortázar', estado: 'offline', avatar: 'angine.jpg' },
    { id: '5', nombre: 'David Lagmanovich', estado: 'online', avatar: 'angine.jpg' },
    { id: '6', nombre: 'Patricio Peralta', estado: 'online', avatar: 'angine.jpg' },
    { id: '7', nombre: 'Raúl Brasca', estado: 'última vez visto: 2h', avatar: 'angine.jpg' },
    { id: '8', nombre: 'Ana María Shua', estado: 'online', avatar: 'angine.jpg' },
    { id: '9', nombre: 'Fredric Brown', estado: 'offline', avatar: 'angine.jpg' },
    { id: '10', nombre: 'Luisa Valenzuela', estado: 'online', avatar: 'angine.jpg' },
    { id: '11', nombre: 'Laura Nicastro', estado: 'online', avatar: 'angine.jpg' }
  ];

 
  private historialMensajes: Record<string, Mensaje[]> = {
    '1': [{ texto: '¿Ya leíste Ceremonia Secreta?', emisor: 'app', timestamp: new Date() }],
    '2': [{ texto: 'El universo es un jardín de senderos que se bifurcan.', emisor: 'app', timestamp: new Date() }],
    '3': [{ texto: 'Cuando despertó, el dinosaurio todavía estaba allí.', emisor: 'app', timestamp: new Date() }],
    '4': [], '5': [], '6': [], '7': [], '8': [], '9': [], '10': [], '11': []
  };
  private historialSignal = signal<Record<string, Mensaje[]>>({
    '1': [{ texto: '¿Ya leíste Ceremonia Secreta?', emisor: 'app', timestamp: new Date() }],
    '2': [{ texto: 'El universo es un jardín...', emisor: 'app', timestamp: new Date() }],
     '3': [{ texto: 'Cuando despertó, el dinosaurio todavía estaba allí.', emisor: 'app', timestamp: new Date() }],
    '4': [], '5': [], '6': [], '7': [], '8': [], '9': [], '10': [], '11': []
  });

idActivo = signal<string | null>(null);
  constructor() {} 
  
  get historial() {
    return this.historialSignal.asReadonly();
  }
getChats(): Chat[] {
    return this.chats;
  }
  getMensajesPorId(id: string): Mensaje[] {
    //return this.historialMensajes[id] || []; 
    return this.historialSignal()[id] || []; 
  }

enviarMensaje(idChat: string, texto: string, emisor: 'usuario' | 'app') {
    const nuevo: Mensaje = { texto, emisor, timestamp: new Date() };

    // 2. Actualizamos el signal usando .update()  
    this.historialSignal.update(historial => {
      const mensajesActuales = historial[idChat] || [];
      return {
        ...historial,
        [idChat]: [...mensajesActuales, nuevo]
      };
    });

    // 3. Respuesta automática con retardo 
    if (emisor === 'usuario') {
      setTimeout(() => {
       
        const cuentoAzar = this.microrrelatos[Math.floor(Math.random() * this.microrrelatos.length)];
        
        // Llamada recursiva: esto disparará el signal de nuevo automáticamente
        this.enviarMensaje(idChat, cuentoAzar, 'app');
      }, 750); 
    }
  }

}