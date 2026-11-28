// TDA Grafo dirigido: nodos = fuentes/barrios, aristas = capacidades en L/día.
// Usa listas de adyacencia (Map de arreglos), no matriz V x V.
class GrafoCapacidades {
  constructor() {
    this.nodos = new Map();
    this.adyacencia = new Map();
  }

  agregarNodo(id, tipo, nombre) {
    if (!id || this.nodos.has(id)) throw new Error(`ID inválido o repetido: ${id}`);
    this.nodos.set(id, { id, tipo, nombre });
    this.adyacencia.set(id, []);
  }

  agregarConexion(origen, destino, capacidadLitrosDia) {
    this.validarConexion(origen, destino, capacidadLitrosDia);
    if (this.adyacencia.get(origen).some(arista => arista.destino === destino)) {
      throw new Error('Ya existe una conexión entre esos nodos');
    }
    this.adyacencia.get(origen).push({ origen, destino, capacidadLitrosDia });
  }

  modificarCapacidad(origen, destino, nuevaCapacidad) {
    this.validarConexion(origen, destino, nuevaCapacidad);
    const arista = this.adyacencia.get(origen).find(a => a.destino === destino);
    if (!arista) throw new Error('La conexión no existe');
    arista.capacidadLitrosDia = nuevaCapacidad;
  }

  validarConexion(origen, destino, capacidad) {
    if (!this.nodos.has(origen) || !this.nodos.has(destino)) {
      throw new Error('Los dos nodos deben estar registrados');
    }
    if (origen === destino) throw new Error('No se admiten conexiones al mismo nodo');
    if (!Number.isSafeInteger(capacidad) || capacidad < 0) {
      throw new Error('La capacidad debe ser un número no negativo');
    }
  }

  // Edmonds-Karp: flujo máximo con BFS sobre la red residual.
  calcularFlujoMaximo(fuente, sumidero) {
    if (!this.nodos.has(fuente) || !this.nodos.has(sumidero) || fuente === sumidero) {
      throw new Error('Fuente y sumidero deben ser nodos diferentes y existentes');
    }
    const residual = new Map([...this.nodos.keys()].map(id => [id, new Map()]));
    for (const a of this.obtenerConexiones()) {
      residual.get(a.origen).set(a.destino, (residual.get(a.origen).get(a.destino) || 0) + a.capacidadLitrosDia);
      if (!residual.get(a.destino).has(a.origen)) residual.get(a.destino).set(a.origen, 0);
    }
    const caminosAumentantes = [];
    let flujoMaximoLitrosDia = 0;
    while (true) {
      const padres = new Map([[fuente, null]]);
      const cola = [fuente];
      for (let i = 0; i < cola.length && !padres.has(sumidero); i++) {
        const u = cola[i];
        for (const [v, capacidad] of residual.get(u)) {
          if (capacidad > 0 && !padres.has(v)) {
            padres.set(v, u);
            cola.push(v);
          }
        }
      }
      if (!padres.has(sumidero)) break;
      let aumento = Infinity;
      const camino = [];
      for (let v = sumidero; v !== fuente; v = padres.get(v)) {
        const u = padres.get(v);
        aumento = Math.min(aumento, residual.get(u).get(v));
        camino.unshift(v);
      }
      camino.unshift(fuente);
      for (let v = sumidero; v !== fuente; v = padres.get(v)) {
        const u = padres.get(v);
        residual.get(u).set(v, residual.get(u).get(v) - aumento);
        residual.get(v).set(u, (residual.get(v).get(u) || 0) + aumento);
      }
      flujoMaximoLitrosDia += aumento;
      caminosAumentantes.push({ camino, litrosDia: aumento });
    }
    const flujosPorConexion = this.obtenerConexiones().map(a => ({
      ...a,
      flujoLitrosDia: Math.max(0, a.capacidadLitrosDia - (residual.get(a.origen).get(a.destino) || 0))
    }));
    return { flujoMaximoLitrosDia, caminosAumentantes, flujosPorConexion };
  }

  obtenerConexiones() {
    return [...this.adyacencia.values()].flatMap(lista => lista.map(a => ({ ...a })));
  }
}
module.exports = GrafoCapacidades;
