// src/routes/tareas.routes.js
const express = require('express');
const router = express.Router();
const tareasController = require('../controllers/tareas.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Todas las rutas de tareas requieren autenticación
router.use(authMiddleware);

router.post('/', tareasController.crearTarea);
router.get('/', tareasController.listarTareas);
router.get('/:id', tareasController.obtenerTarea);
router.put('/:id', tareasController.actualizarTarea);
router.delete('/:id', tareasController.eliminarTarea);

module.exports = router;