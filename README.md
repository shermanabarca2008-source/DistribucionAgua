# Agua Loja — distribución de agua por cisternas
Prototipo académico. Node.js 22 recomendado. React, Express y Leaflet/OpenStreetMap.

## Instalación
```bash
git clone https://github.com/Jullxn28/CICLO3_Proyecto_EstructuraDatos_Grupo6.git
cd CICLO3_Proyecto_EstructuraDatos_Grupo6
npm install
npm test
```
Después de incorporar esta versión al repositorio, los comandos anteriores descargan el código actualizado. Si usa el ZIP, basta descomprimir y entrar en su carpeta.
```bash
read -s -p 'Contraseña administrador (8 caracteres mínimo): ' ADMIN_PASSWORD; echo
export ADMIN_PASSWORD
npm run web
```
Abrir http://localhost:3000. Correo inicial admin@agua.local; la contraseña es la elegida. El registro público crea clientes. `npm run web` compila React y arranca Express; `npm run build` y `npm run server` permiten hacerlo por separado. `npm start` inicia una simulación independiente en terminal. No ejecutar dos servidores sobre el mismo directorio de datos.

## Datos y límites
Oferta: suma de capacidades desde S; demanda: litros diarios solicitados; arista: límite de litros/día; capacidad diaria de cisterna: capacidad por viaje × viajes máximos. B3 permanece desconectado deliberadamente. El escenario base tiene oferta 12000, demanda 13000, flujo 10000 y déficit 3000 L/día. Las coordenadas son demostrativas, no rutas ni GPS. La persistencia web se guarda en datos/local; no hay reinicio automático de jornada. JSONL es un ejemplo derivado del escenario, no una segunda fuente de verdad. Los resultados se recalculan al consultar. El modelo usa una solicitud agregada por barrio. No publicar este prototipo local sin endurecer autenticación y HTTPS.

## Documentación
- docs/contrato-api.md: endpoints.
- docs/ux-mvp.md: pantallas y demostración.
- docs/resultados-pruebas.md: ejecución real y benchmark.
- docs/estado-issues.md: pendientes y responsables por rol.

Fuentes técnicas: https://leafletjs.com/ ; https://www.openstreetmap.org/copyright ; https://expressjs.com/ ; https://react.dev/ ; https://nodejs.org/ .
