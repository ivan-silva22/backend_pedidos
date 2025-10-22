import mongoose, {Schema} from "mongoose";

const usuarioSchema = new Schema({
    nombre_apellido: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 100,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        minLength: 6,
        maxLength: 100,
    },
    rol: {
        type: String,
        enum: ['admin', 'cliente'],
        default: 'cliente',
    },
});

const Usuario = mongoose.model('Usuario', usuarioSchema);

export default Usuario;