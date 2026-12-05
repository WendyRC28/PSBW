CREATE TABLE IF NOT EXISTS muestras (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 codigo TEXT NOT NULL UNIQUE,
 masa_gramos REAL NOT NULL CHECK(masa_gramos>0)
);
INSERT INTO muestras(codigo,masa_gramos) VALUES('M001',2.5),('M002',4.0);
