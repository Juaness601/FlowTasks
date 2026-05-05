// src/validations/tarea.validation.js
// Este middleware valida los datos de entrada para crear/actualizar tareas
const validateTarea = (req, res, next) => {
    const { titulo, fecha, estado } = req.body;
    if (req.method === 'POST' && !titulo) {
        return res.status(400).json({ error: 'El título es obligatorio' });
    }
    if (fecha && !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        return res.status(400).json({ error: 'La fecha debe tener formato YYYY-MM-DD' });
    }
    if (estado && !['pendiente', 'completado'].includes(estado)) {
        return res.status(400).json({ error: 'El estado debe ser "pendiente" o "completado"' });
    }
    next();
};

module.exports = { validateTarea };