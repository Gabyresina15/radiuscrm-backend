import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Función de conexión a la Base de Datos
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI as string);
    console.log(`[Base de Datos]: MongoDB Conectado en clúster: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[Error de Base de Datos]: ${error}`);
    process.exit(1);
  }
};

// Inicializar conexión
connectDB();

// Endpoint de prueba de salud (Healthcheck)
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'activo', message: 'API de RadiusCRM funcionando' });
});

// Levantar el servidor
app.listen(PORT, () => {
  console.log(`[Servidor]: RadiusCRM corriendo en el puerto ${PORT}`);
});