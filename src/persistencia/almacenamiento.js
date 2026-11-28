const fs=require('node:fs'), path=require('node:path'), {randomUUID}=require('node:crypto');
// Reemplazo atómico en el mismo directorio; no se ocultan errores de JSON.
function guardar(file,data){fs.mkdirSync(path.dirname(file),{recursive:true});const tmp=file+'.'+randomUUID()+'.tmp';try{fs.writeFileSync(tmp,JSON.stringify(data,null,2),{mode:0o600});fs.renameSync(tmp,file);}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}}
function cargar(file){return JSON.parse(fs.readFileSync(file,'utf8'));}
module.exports={guardar,cargar};
