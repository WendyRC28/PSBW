CREATE TABLE paquetes (
 id INTEGER PRIMARY KEY,
 codigo TEXT NOT NULL UNIQUE,
 estado TEXT NOT NULL CHECK(estado IN ('recibido','clasificado','despachado'))
);
INSERT INTO paquetes VALUES(1,'P001','recibido'),(2,'P002','clasificado'),(3,'P003','despachado');
