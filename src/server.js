// Entrada compatible con la versión anterior.
require('../server/app').crearApp().listen(process.env.PORT||3000,'127.0.0.1',()=>console.log('http://localhost:'+(process.env.PORT||3000)));
