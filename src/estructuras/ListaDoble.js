const NodoDoble = require('./NodoDoble');

// TDA ListaDoble: historial navegable de entregas de agua.
class ListaDoble {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.actual = null;
    this.longitud = 0;
  }

  insertarFinal(dato) {
    const nuevo = new NodoDoble(dato);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.actual = nuevo;
    } else {
      nuevo.anterior = this.cola;
      this.cola.siguiente = nuevo;
    }
    this.cola = nuevo;
    this.longitud++;
  }

  obtenerActual() {
    return this.actual ? this.actual.dato : null;
  }

  avanzar() {
    if (this.actual && this.actual.siguiente) this.actual = this.actual.siguiente;
    return this.obtenerActual();
  }

  retroceder() {
    if (this.actual && this.actual.anterior) this.actual = this.actual.anterior;
    return this.obtenerActual();
  }

  eliminarActual() {
    if (!this.actual) return null;
    const nodo = this.actual;
    if (nodo.anterior) nodo.anterior.siguiente = nodo.siguiente;
    else this.cabeza = nodo.siguiente;
    if (nodo.siguiente) nodo.siguiente.anterior = nodo.anterior;
    else this.cola = nodo.anterior;
    this.actual = nodo.siguiente || nodo.anterior || null;
    nodo.anterior = null;
    nodo.siguiente = null;
    this.longitud--;
    return nodo.dato;
  }

  aArreglo() {
    const resultado = [];
    let nodo = this.cabeza;
    while (nodo) {
      resultado.push(nodo.dato);
      nodo = nodo.siguiente;
    }
    return resultado;
  }
}
module.exports = ListaDoble;
