require('dotenv').config();

// Validación Fail-Fast: si falta el puerto, detenemos el arranque inmediatamente
if (!process.env.PORT) {
  throw new Error('ERROR CRÍTICO: La variable de entorno PORT no está definida en el archivo .env');
}

const config = {
  port: Number(process.env.PORT),
  nodeEnv: process.env.NODE_ENV || 'development'
};

module.exports = config;