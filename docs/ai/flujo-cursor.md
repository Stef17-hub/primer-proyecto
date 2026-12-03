# Flujo de Cursor

## Situaciones usadas con comandos y el prompt usado en este mismo

**Chat Contextual Ctrl + L:**  Se escribio @app.js dentro del chat, se le realizo la pregunta de "@app.js ¿Cómo podría mejorar la eficiencia de la función renderizarTareas?"

La respuesta vino con 3 apartados distintos para hacer mejoria la eficiencia de la funcion pedida:

1. Sacar del bucle lo que no cambia
coloresPrioridad se crea de nuevo en cada tarea, y .tarea-item se busca y no se usa. El mapa de colores puede vivir fuera de la función
2. Insertar el DOM de una sola vez
Ahora cada appendChild mete un nodo en la lista viva. Junta los clones en un DocumentFragment y sustitúyelos con replaceChildren, que vacía y pinta en una sola operación (mejor que innerHTML = '', que además parsea HTML)
3. Un solo listener para toda la lista
Hoy cada renderizado ata dos addEventListener por tarea y, al vaciar el innerHTML, el navegador los tira y hay que volver a crearlos. Con delegación se registran una vez, fuera de renderizarTareas, y el data-id del <li> dice qué tarea es


**Edición Inline Ctrl + K:** Se selecciona un bloque de código dentro de app.js y se le pidio "Añade un comentario explicando qué hace este bloque"

El tiempo en detalle fue breve en dar hacer lo pedido, hizo las modificaciones y antes de hacerlas por completo hizo un pedido de permiso, las lineas cambiadas fueron desde la 21 hasta la 33

**Composer Ctrl + I:** Permite editar varios archivos a la vez. Se le pidio cambios que afecten tanto al HTML como al JS simultáneamente.

## Resumen

El uso de Curso facilito mucho a nivel de eficiencia a la par de soltura de poder modificar archivos de manera simultanea.