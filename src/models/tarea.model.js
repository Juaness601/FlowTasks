// src/models/Tarea.model.js
const mongoose = require('mongoose');

const tareaSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true,
        trim: true
    },
    descripcion: {
        type: String,
        default: ''
    },
    fecha: {
        type: String, // mantenemos formato YYYY-MM-DD como string por simplicidad
        default: null
    },
    estado: {
        type: String,
        enum: ['pendiente', 'completado'],
        default: 'pendiente'
    },
    usuarioId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Tarea', tareaSchema);