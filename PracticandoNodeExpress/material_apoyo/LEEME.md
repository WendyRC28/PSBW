# Material de apoyo de la Tarea 3

Estas bases contienen datos ficticios. No incluyen la solución de los ejercicios.

1. Copia esta carpeta completa en la raíz de tu entrega y llámala material_apoyo.
2. En la raíz ejecuta npm init -y (si no hay package.json) y npm install express@5 sqlite3@5.
3. Desde esa misma raíz prepara cada base con el comando correspondiente:

```text
node material_apoyo/preparar.cjs 05 ejercicio05/muestras.sqlite
node material_apoyo/preparar.cjs 06 ejercicio06/observaciones.sqlite
node material_apoyo/preparar.cjs 07 ejercicio07/paquetes.sqlite
node material_apoyo/preparar.cjs 09 ejercicio09/registros.sqlite
```

El preparador NO sobrescribe archivos. Para reiniciar un caso, usa otra ruta de salida y configura tu script para esa base, o mueve la base anterior antes de repetir el comando. Copiar una base mientras está siendo usada puede dar resultados inconsistentes: cierra antes la conexión.

Ejercicio 08: datos.json contiene las filas iniciales. Tú debes crear las tablas, activar claves foráneas e insertar estos datos mediante tu código.

Ejercicio 10: copia schema.sql, init.cjs y app_defectuosa.cjs a tu carpeta ejercicio10. Ejecuta node ejercicio10/init.cjs. Conserva app_defectuosa.cjs sin modificar y trabaja en una copia llamada app.cjs. Ejecuta node ejercicio10/app.cjs. No copies la base etiquetas.sqlite de otra entrega.

Usa consultas parametrizadas en tu solución. La concatenación SQL y el manejo de errores incorrecto del archivo defectuoso son fallas intencionales que debes corregir.

Datos de referencia desde las bases recién preparadas:
- Ej. 05: 2 muestras iniciales, M001 y M002.
- Ej. 06: categoria=flora, texto=hojas, pagina=2, limite=2: total=5, ids 6 y 10.
- Ej. 07: 1 recibido, 2 clasificado, 3 despachado.
- Ej. 08: Orion: 2 estrellas y promedio 5; Lira: 1 y promedio 8; Cisne: 0 y promedio null.
- Ej. 09: estacion=Norte, minimo=12, maximo=20, pagina=1, limite=2: total=3, ids 1 y 4.

Dependencias: https://github.com/TryGhost/node-sqlite3/wiki/API
Postman: https://learning.postman.com/docs/getting-started/quick-start/
