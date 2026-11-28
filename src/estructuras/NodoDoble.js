// En una lista doble, cada nodo conoce al anterior y al siguiente.
class NodoDoble {
  constructor(dato) {
    this.dato = dato;
    this.anterior = null;
    this.siguiente = null;
  }
}
module.exports = NodoDoble;
