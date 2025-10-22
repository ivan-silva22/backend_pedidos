import express from 'express';
import cors from "cors";
import * as dotenv from "dotenv";
import morgan from "morgan";
import path from "path";
import productosRouter from './src/routes/productos.routes.js';
import usuariosRouter from './src/routes/usuarios.routes.js';
import './src/database/dbConnection.js';


dotenv.config();

const app = express();


app.set('PORT', process.env.PORT || 4000);

app.listen(app.get('PORT'), () => {
    console.log(`Servidor corriendo en el puerto ${app.get('PORT')}`);
});

app.use(express.json());
app.use(express.urlencoded({ extended:true }));
app.use(cors());
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', productosRouter);
app.use('/api/auth', usuariosRouter);