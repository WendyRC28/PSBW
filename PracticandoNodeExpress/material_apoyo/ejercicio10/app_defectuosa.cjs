// ARCHIVO PARA CORREGIR. Contiene fallas intencionales.
// Ejecutar solo como práctica local. Conservar esta versión como referencia.
const express=require('express');
const sqlite3=require('sqlite3').verbose();
const path=require('node:path');
const app=express();app.use(express.json());
const db=new sqlite3.Database(path.join(__dirname,'etiquetas.sqlite'));
app.get('/api/etiquetas',(req,res)=>{
 const buscar=req.query.buscar||'';
 const sql="SELECT * FROM etiquetas WHERE nombre LIKE '%"+buscar+"%' ORDER BY id";
 db.all(sql,(err,filas)=>{
  if(err)throw err;
  res.json(filas);
 });
});
app.post('/api/etiquetas',(req,res)=>{
 db.run('INSERT INTO etiquetas(nombre) VALUES(?)',[req.body.nombre],err=>{
  if(err)console.log(err.message);
 });
 res.status(201).json({mensaje:'Etiqueta registrada'});
});
app.patch('/api/etiquetas/:id',(req,res)=>{
 db.run('UPDATE etiquetas SET nombre=? WHERE id=?',[req.body.nombre,req.params.id],err=>{
  if(err)throw err;
  res.json({mensaje:'Etiqueta actualizada'});
 });
});
app.delete('/api/etiquetas/:id',(req,res)=>{
 db.run('DELETE FROM etiquetas WHERE id=?',[req.params.id],err=>{
  if(err)throw err;
  res.sendStatus(204);
 });
});
app.listen(3010,'127.0.0.1',()=>console.log('Ejercicio 10: puerto 3010'));
