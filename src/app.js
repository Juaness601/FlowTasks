// src/app.js
const express = require('express');
const connectDB = require('./database'); // Importamos la conexión
const authRoutes = require('./routes/auth.routes');
const tareasRoutes = require('./routes/tareas.routes');

const app = express();

// Conectar a MongoDB
connectDB();

app.use(express.json());

// CORS (configurado para el frontend en Render)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'https://flowtasks-sykt.onrender.com'); // 👈 tu frontend
    res.header('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') return res.sendStatus(200);
    next();
});

// Rutas (igual)
app.use('/auth', authRoutes);
app.use('/tareas', tareasRoutes);

// Manejadores de error (igual)
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;