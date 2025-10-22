import mongoose from "mongoose";
import 'dotenv/config';

const cadenaConexion = process.env.MONGODB_URI || 'mongodb://localhost:27017/resto';

mongoose.connect(cadenaConexion);

const datosConexion = mongoose.connection;

datosConexion.once('open', () => {
    console.log('Base de datos conectada');
})