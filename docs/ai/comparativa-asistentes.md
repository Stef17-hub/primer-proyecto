# Comparativas de asistentes

## Prompts usados 

## Explícame qué es el Event Loop en JavaScript y cómo se relaciona con el almacenamiento asíncrono, usando una analogía sencilla y un ejemplo breve

* **Chatgpt:** Fue respondio netamente a nivel textual y sin decirle agrego una imagen intuitiva, pero el ligero detalle es que este mismo se toma su tiempo en dar vueltas en el mismo tema, en algunas ocasiones pareciendo redundante.

* **Claude:** En este caso Claude fue algo mas directo y simplmemente puso de ejemplo el codigo, un poco mas simple que con chatgpt, pero claro y sin redundancia, por lo usual claude sirve mas a nivel pensamiento o desarrollo de prompts.

---

## En este caso se uso 2 fallos del codigo de manera intencionada
const tareas = localStorage.getItem('taskflow_tareas') || [];
document.getElementById('form-tarea').addEventListener('submitt', (e) => {
  tareas.push({ titulo: 'Nueva' });
});

* **Chatgpt:** Esta vez dio una respuesta algo mas concreta, pero solamente se enfoco un lo pedido de corregir el codigo, dejando distinto tipos de apertura y se quedo sin explicar algunos cambios que realizo en el codigo.

* **Claude:** Dio una respuesta bien formulada, detallando los errores del codigo y como lo solucionaria, tambien explica mejorias que podria hacer y de que manera estas mejoras podrian afectar a la pagina de manera positiva.

---

## Escribe una función en JavaScript puro que reciba un array de objetos tarea (con id, titulo y prioridad) y devuelva las tareas ordenadas de mayor a menor prioridad (alta > media > baja)

* **Chatgpt:** En este caso la solucion fue casi la misma, pero a nivel de codigo esta estructurada de manera algo desordenado.

* **Claude:** Aqui ocurre lo contrario, el codigo esta impecable y explicado a detalle. Tambien cabe recalcar que con Claude a nivel de lectura y estructuracion de codigo es mucho mejor que chatgpt.