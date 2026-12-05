// Herramienta de preparación. No contiene las funciones que debes resolver.
const fs=require('node:fs');
const path=require('node:path');
const sqlite3=require('sqlite3').verbose();
const [ejercicio,salida]=process.argv.slice(2);
const fuentes={'05':'ejercicio05/muestras.sql','06':'ejercicio06/observaciones.sql',
 '07':'ejercicio07/paquetes.sql','09':'ejercicio09/registros.sql'};
if(!fuentes[ejercicio]||!salida){console.error('Uso: node material_apoyo/preparar.cjs 06 ejercicio06/observaciones.sqlite');process.exit(1);}
const destino=path.resolve(salida);
if(fs.existsSync(destino)){console.error('El archivo ya existe. Para repetir pruebas, usa otro nombre o mueve tu base anterior. No se sobrescribe.');process.exit(1);}
fs.mkdirSync(path.dirname(destino),{recursive:true});
const db=new sqlite3.Database(destino,err=>{
 if(err){console.error(err.message);process.exitCode=1;return;}
 db.exec(fs.readFileSync(path.join(__dirname,fuentes[ejercicio]),'utf8'),error=>{
  if(error){console.error(error.message);process.exitCode=1;}
  else console.log('Base preparada: '+destino);
  db.close();
 });
});
