const NodoSimple = require('./NodoSimple');

// TDA ListaSimple: almacena solicitudes y permite buscarlas o eliminarlas por id.
class ListaSimple {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.longitud = 0;
  }

  insertarFinal(dato) {
    const nuevo = new NodoSimple(dato);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
    } else {
      this.cola.siguiente = nuevo;
    }
    this.cola = nuevo;
    this.longitud++;
  }

  buscarPorId(id) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (actual.dato.id === id) return actual.dato;
      actual = actual.siguiente;
    }
    return null;
  }

  eliminarPorId(id) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (actual.dato.id === id) {
        if (anterior === null) this.cabeza = actual.siguiente;
        else anterior.siguiente = actual.siguiente;
        if (this.cola === actual) this.cola = anterior;
        const eliminado = actual.dato;
        actual.siguiente = null; // Rompe el enlace de la lista.
        this.longitud--;
        return eliminado;
      }
      anterior = actual;
      actual = actual.siguiente;
    }
    return null;
  }

  aArreglo() {
    const resultado = [];
    let actual = this.cabeza;
    while (actual !== null) {
      resultado.push(actual.dato);
      actual = actual.siguiente;
    }
    return resultado;
  }
}
module.exports = ListaSimple;
