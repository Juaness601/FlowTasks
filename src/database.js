// src/database.js
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // URI con tu usuario y contraseña real
        const mongoURI = 'mongodb+srv://juaness:101418@cluster0.nf56mun.mongodb.net/tareasdb?appName=Cluster0';
        
        // Conexión sin opciones obsoletas (useNewUrlParser, useUnifiedTopology ya no son necesarias)
        const conn = await mongoose.connect(mongoURI);
        
        console.log(`✅ MongoDB Conectado: ${conn.connection.host}`);
    } catch (error) {
        console.error('❌ Error de conexión a MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;