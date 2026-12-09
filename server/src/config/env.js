require('dotenv').config();

// En local mantenemos tu validación Fail-Fast; en Vercel el puerto es dinámico
if (!process.env.VERCEL && !process.env.PORT) {
  throw new Error('ERROR CRÍTICO: La variable de entorno PORT no está definida en el archivo .env');
}

const config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development'
};

module.exports = config;