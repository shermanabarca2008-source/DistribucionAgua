const express=require('express'),path=require('node:path'),fs=require('node:fs'),crypto=require('node:crypto');
const Servicio=require('../src/servicios/servicioDistribucion'),{cargar,guardar}=require('../src/persistencia/almacenamiento');
// Fábrica aislada para pruebas HTTP y ejecución local. Cada escenario tiene su propio historial.
function crearApp({dir=path.join(__dirname,'../datos'),password=process.env.ADMIN_PASSWORD,email=process.env.ADMIN_EMAIL||'admin@agua.local'}={}){
 const app=express(),usersFile=path.join(dir,'usuarios.local.json'),sessions=new Map();let users=fs.existsSync(usersFile)?cargar(usersFile):[];
 const hash=(p,s)=>crypto.scryptSync(p,s,64).toString('hex');
 function registrar(email,password,role){if(typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email)||typeof password!=='string'||password.length<8||password.length>128)throw Error('Correo válido y contraseña de 8 a 128 caracteres');email=email.toLowerCase();if(users.some(u=>u.email===email))throw Error('Correo registrado');const salt=crypto.randomBytes(16).toString('hex');const next=[...users,{email,role,salt,hash:hash(password,salt)}];guardar(usersFile,next);users=next;}
 if(!users.some(u=>u.role==='admin'))registrar(email,password,'admin');
 const idValido=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,50}$/.test(id);
 function archivo(id){if(!idValido(id))throw Error('ID de escenario inválido');return path.join(dir,'local',id+'.json');}
 function servicio(id){const f=archivo(id);if(fs.existsSync(f)){const d=cargar(f);return new Servicio(d.escenario,d.historial);}if(id==='base')return new Servicio(cargar(path.join(dir,'escenario.json')));const e=Error('Escenario inexistente');e.status=404;throw e;}
 function persistir(id,s){guardar(archivo(id),{escenario:s.escenario,historial:s.historial.aArreglo()});}
 app.use(express.json({limit:'32kb'}));app.use('/api',(req,res,next)=>{res.set('Cache-Control','no-store');if(!['GET','HEAD'].includes(req.method)&&req.headers.origin&&req.headers.origin!==`http://${req.headers.host}`)return res.status(403).json({error:'Origen no permitido'});next();});
 app.post('/api/register',(req,res)=>{registrar(req.body.email,req.body.password,'cliente');res.status(201).json({ok:true});});
 app.post('/api/login',(req,res)=>{const {email,password}=req.body;const u=typeof email==='string'&&users.find(u=>u.email===email.toLowerCase());if(!u||typeof password!=='string'||password.length>128||!crypto.timingSafeEqual(Buffer.from(u.hash,'hex'),Buffer.from(hash(password,u.salt),'hex')))return res.status(401).json({error:'Credenciales incorrectas'});const sid=crypto.randomBytes(32).toString('hex');sessions.set(sid,{role:u.role,expires:Date.now()+28800000});res.cookie('sid',sid,{httpOnly:true,sameSite:'strict',maxAge:28800000});res.json({role:u.role});});
 app.use('/api',(req,res,next)=>{req.sid=(req.headers.cookie||'').match(/(?:^|;\s*)sid=([a-f0-9]+)/)?.[1];req.user=sessions.get(req.sid);if(!req.user||req.user.expires<Date.now())return res.status(401).json({error:'Inicia sesión'});next();});
 app.post('/api/logout',(req,res)=>{sessions.delete(req.sid);res.clearCookie('sid');res.json({ok:true});});
 app.use('/api',(req,res,next)=>{req.escenarioId=req.query.escenario||'base';req.servicio=servicio(req.escenarioId);next();});
 const admin=(req,res,next)=>req.user.role==='admin'?next():res.status(403).json({error:'Solo administrador'});
 app.get('/api/state',(req,res)=>res.json({...req.servicio.estado(),role:req.user.role}));
 app.get('/api/escenario',(req,res)=>res.json(req.servicio.escenario));app.get('/api/barrios',(req,res)=>res.json(req.servicio.analizarRed().flujosPorBarrio));app.get('/api/historial',(req,res)=>res.json(req.servicio.historial.aArreglo()));app.get('/api/solicitudes',(req,res)=>res.json(req.servicio.estado().cola));
 app.post('/api/calcular',(req,res)=>res.json(req.servicio.analizarRed()));app.post('/api/simular',admin,(req,res)=>res.json(req.servicio.simular(req.body)));
 function mutar(fn){return (req,res)=>{const result=fn(req.servicio,req);persistir(req.escenarioId,req.servicio);res.json({result:result??null,estado:req.servicio.estado()});};}
 app.post('/api/planificar',admin,mutar(s=>s.planificar()));app.post('/api/confirmar',admin,mutar((s,r)=>s.confirmarEntrega(r.body.id)));app.post('/api/cancelar',admin,mutar(s=>s.cancelarUltimaAsignacion()));app.patch('/api/demanda/:id',admin,mutar((s,r)=>s.actualizarDemanda(r.params.id,r.body.demandaLitrosDia)));app.post('/api/escenarios',admin,(req,res)=>{const id=req.body.id;if(id==='base'||fs.existsSync(archivo(id)))throw Error('Escenario existente');const s=new Servicio({...req.servicio.escenario,id});persistir(id,s);res.status(201).json({id});});
 app.use('/api',(req,res)=>res.status(404).json({error:'No encontrado'}));app.use(express.static(path.join(__dirname,'../web/dist')));app.use((err,req,res,next)=>res.status(err.status||400).json({error:err.message}));return app;
}
if(require.main===module)crearApp().listen(process.env.PORT||3000,'127.0.0.1',()=>console.log('http://localhost:'+(process.env.PORT||3000)));module.exports={crearApp};
