// src/controllers/tareas.controller.js
const Tarea = require('../models/Tarea.model');

exports.listarTareas = async (req, res) => {
    try {
        const usuarioId = req.user.userId;
        const { estado, fecha } = req.query;

        const filtro = { usuarioId };
        if (estado) filtro.estado = estado;
        if (fecha) filtro.fecha = fecha;

        const tareas = await Tarea.find(filtro).sort({ createdAt: -1 });
        res.json(tareas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al listar tareas' });
    }
};

exports.obtenerTarea = async (req, res) => {
    try {
        const usuarioId = req.user.userId;
        const tareaId = req.params.id;

        const tarea = await Tarea.findOne({ _id: tareaId, usuarioId });
        if (!tarea) {
            return res.status(404).json({ error: 'Tarea no encontrada' });
        }
        res.json(tarea);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener tarea' });
    }
};

exports.crearTarea = async (req, res) => {
    try {
        const usuarioId = req.user.userId;
        const { titulo, descripcion, fecha, estado } = req.body;

        if (!titulo) {
            return res.status(400).json({ error: 'El título es obligatorio' });
        }

        const nuevaTarea = new Tarea({
            titulo,
            descripcion,
            fecha,
            estado: estado || 'pendiente',
            usuarioId
        });
        await nuevaTarea.save();
        res.status(201).json(nuevaTarea);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al crear tarea' });
    }
};

exports.actualizarTarea = async (req, res) => {
    try {
        const usuarioId = req.user.userId;
        const tareaId = req.params.id;
        const { titulo, descripcion, fecha, estado } = req.body;

        const tarea = await Tarea.findOneAndUpdate(
            { _id: tareaId, usuarioId },
            { titulo, descripcion, fecha, estado },
            { new: true, runValidators: true }
        );

        if (!tarea) {
            return res.status(404).json({ error: 'Tarea no encontrada' });
        }
        res.json(tarea);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al actualizar tarea' });
    }
};

exports.eliminarTarea = async (req, res) => {
    try {
        const usuarioId = req.user.userId;
        const tareaId = req.params.id;

        const tarea = await Tarea.findOneAndDelete({ _id: tareaId, usuarioId });
        if (!tarea) {
            return res.status(404).json({ error: 'Tarea no encontrada' });
        }
        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al eliminar tarea' });
    }
};