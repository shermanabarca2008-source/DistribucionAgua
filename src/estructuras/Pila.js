const NodoSimple = require('./NodoSimple');

// TDA Pila: LIFO (último en entrar, primero en salir).
// Cada push agrega un nodo al inicio: O(1).
class Pila {
  constructor() {
    this.cima = null;
    this.longitud = 0;
  }

  apilar(dato) {
    const nodo = new NodoSimple(dato);
    nodo.siguiente = this.cima;
    this.cima = nodo;
    this.longitud++;
  }

  desapilar() {
    if (this.cima === null) return null;
    const nodo = this.cima;
    this.cima = nodo.siguiente;
    nodo.siguiente = null;
    this.longitud--;
    return nodo.dato;
  }

  verCima() {
    return this.cima ? this.cima.dato : null;
  }

  estaVacia() {
    return this.cima === null;
  }
}
module.exports = Pila;
