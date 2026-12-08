const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');

// Definición de endpoints RESTful relativos al prefijo /api/v1/tasks
router.get('/', taskController.listarTareas);
router.post('/', taskController.crearTarea);
router.patch('/:id', taskController.actualizarTarea);
router.delete('/:id', taskController.eliminarTarea);

module.exports = router;