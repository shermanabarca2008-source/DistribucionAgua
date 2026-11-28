// Contrato único: capacidades enteras en litros por día; IDs independientes del nombre.
const entero = n => Number.isSafeInteger(n) && n >= 0 && n <= 1e9;
function validar(e) {
  if (!e || !['fuentes','barrios','conexiones','cisternas'].every(k=>Array.isArray(e[k]))) throw Error('Escenario inválido');
  const ids = new Set(['S','T']);
  for (const n of [...e.fuentes,...e.barrios]) {
    if (!n || typeof n.id !== 'string' || !/^[A-Za-z0-9_-]+$/.test(n.id) || ids.has(n.id) || typeof n.nombre !== 'string') throw Error('Nodo inválido o duplicado');
    ids.add(n.id);
  }
  const fuentes=new Set(e.fuentes.map(n=>n.id)), barrios=new Set(e.barrios.map(n=>n.id)), aristas=new Set(), placas=new Set();
  for(const b of e.barrios) if(!entero(b.demandaLitrosDia)) throw Error('Demanda inválida');
  for(const a of e.conexiones){const k=JSON.stringify([a.origen,a.destino]); if(!entero(a.capacidadLitrosDia)||aristas.has(k)||!((a.origen==='S'&&fuentes.has(a.destino))||(fuentes.has(a.origen)&&barrios.has(a.destino)))) throw Error('Conexión inválida o duplicada'); aristas.add(k);}
  for(const c of e.cisternas){if(typeof c.placa!=='string'||!c.placa||placas.has(c.placa)||!entero(c.capacidadLitros)||!c.capacidadLitros||!entero(c.viajesMaximosDia)||!Number.isSafeInteger(c.capacidadLitros*c.viajesMaximosDia))throw Error('Cisterna inválida'); placas.add(c.placa);}
  return structuredClone(e);
}
module.exports={validar,entero};
