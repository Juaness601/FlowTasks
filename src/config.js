// src/config.js
module.exports = {
    PORT: process.env.PORT || 3000,
    JWT_SECRET: process.env.JWT_SECRET || 'mi_clave_super_segura_cambiar_en_produccion',
    JWT_EXPIRES_IN: '8h'
};