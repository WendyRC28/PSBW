const fs=require('node:fs');
const path=require('node:path');
const sqlite3=require('sqlite3').verbose();
const db=new sqlite3.Database(path.join(__dirname,'etiquetas.sqlite'),err=>{
 if(err){console.error(err.message);process.exitCode=1;return;}
 db.exec(fs.readFileSync(path.join(__dirname,'schema.sql'),'utf8'),err=>{
  if(err){console.error(err.message);process.exitCode=1;}
  else console.log('Etiquetas preparadas');
  db.close();
 });
});
