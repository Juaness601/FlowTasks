// src/models/Usuario.model.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    passwordHash: {
        type: String,
        required: true
    }
}, {
    timestamps: true // agrega createdAt y updatedAt automáticamente
});

// Método estático para buscar por email
usuarioSchema.statics.findByEmail = function(email) {
    return this.findOne({ email });
};

// Método de instancia para comparar contraseñas
usuarioSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.passwordHash);
};

module.exports = mongoose.model('Usuario', usuarioSchema);