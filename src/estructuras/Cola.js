const NodoSimple = require('./NodoSimple');

// TDA Cola: FIFO (primero en entrar, primero en salir).
// Mantener frente y final permite encolar y desencolar en O(1).
class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.longitud = 0;
  }

  encolar(dato) {
    const nuevo = new NodoSimple(dato);
    if (this.final === null) this.frente = nuevo;
    else this.final.siguiente = nuevo;
    this.final = nuevo;
    this.longitud++;
  }

  desencolar() {
    if (this.frente === null) return null;
    const nodo = this.frente;
    this.frente = nodo.siguiente;
    if (this.frente === null) this.final = null;
    nodo.siguiente = null;
    this.longitud--;
    return nodo.dato;
  }

  verFrente() {
    return this.frente ? this.frente.dato : null;
  }

  estaVacia() {
    return this.frente === null;
  }
}
module.exports = Cola;
