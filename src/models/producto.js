import mongoose, {Schema} from "mongoose";

const productoSchema = new Schema({
    nombreProducto: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 100,
    },
    imagenProducto: {
        type: String,
        required: true,
    },
    categoriaProducto: {
        type: String,
        required: true,
    },
    precioProducto: {
        type: Number,
        required: true,
        min: 0,
        max: 10000,
    }
});

const Producto = mongoose.model('Producto', productoSchema);

export default Producto;