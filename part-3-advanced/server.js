'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync(path.join(__dirname, 'bakery.sqlite'));
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, category TEXT NOT NULL, price_cents INTEGER NOT NULL CHECK(price_cents>=0));
CREATE TABLE IF NOT EXISTS notes(id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE, note TEXT NOT NULL CHECK(length(note)<=240));`);
const seed = db.prepare('INSERT OR IGNORE INTO products(name,category,price_cents) VALUES(?,?,?)');
for (const row of [['Strawberry Cake','cake',600],['Croissant','pastry',350],['Country Loaf','bread',700],['Cupcake','cake',400]]) seed.run(...row);
const selectProducts=db.prepare('SELECT id,name,category,price_cents FROM products ORDER BY id');
const selectNotes=db.prepare('SELECT notes.id, notes.product_id, products.name AS product_name, notes.note FROM notes JOIN products ON products.id=notes.product_id ORDER BY notes.id DESC');
const addNote=db.prepare('INSERT INTO notes(product_id,note) VALUES(?,?)');
const deleteNote=db.prepare('DELETE FROM notes WHERE id=?');
const exists=db.prepare('SELECT id FROM products WHERE id=?');
const send=(res,code,data)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));};
const files={'/':'index.html','/index.html':'index.html','/styles.css':'styles.css','/app.js':'app.js'};
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
const server=http.createServer(async(req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 if(req.method==='GET'&&pathname==='/api/products')return send(res,200,selectProducts.all());
 if(req.method==='GET'&&pathname==='/api/notes')return send(res,200,selectNotes.all());
 if(req.method==='POST'&&pathname==='/api/notes'){
  try{let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>2048)return send(res,413,{error:'Request too large'});}const data=JSON.parse(raw);const id=Number(data.product_id);const note=data.note;
   if(!Number.isSafeInteger(id)||typeof note!=='string'||note.trim().length<1||note.trim().length>240)return send(res,400,{error:'Choose a product and enter 1-240 characters.'});
   if(!exists.get(id))return send(res,400,{error:'Product not found.'});
   const result=addNote.run(id,note.trim());return send(res,201,{id:Number(result.lastInsertRowid)});
  }catch{return send(res,400,{error:'Invalid JSON request.'});}
 }
 if(req.method==='DELETE'&&/^\/api\/notes\/\d+$/.test(pathname)){
  const id=Number(pathname.split('/').pop());if(!Number.isSafeInteger(id))return send(res,400,{error:'Invalid ID'});
  const result=deleteNote.run(id);return send(res,result.changes?200:404,result.changes?{deleted:true}:{error:'Not found'});
 }
 if(req.method==='GET'&&Object.hasOwn(files,pathname)){
  const file=path.join(__dirname,'public',files[pathname]);res.writeHead(200,{'Content-Type':types[path.extname(file)],'X-Content-Type-Options':'nosniff'});return fs.createReadStream(file).pipe(res);
 }
 return send(res,404,{error:'Not found'});
});
// Intentionally localhost-only: no login or authorization in this teaching demo.
server.listen(3000,'127.0.0.1',()=>console.log('Training app: http://127.0.0.1:3000'));
