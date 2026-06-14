export interface Mensaje {
  texto: string;           // El contenido 
  emisor: 'usuario' | 'app'; 
  timestamp?: Date;       //vemos
}