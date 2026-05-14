export class Coleccionable {
  constructor(id, nombre, tipo, rareza) {
    this.id = id || Date.now();
    this.nombre = nombre;
    this.tipo = tipo;
    this.rareza = rareza;
  }
}