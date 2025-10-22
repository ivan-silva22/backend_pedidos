import Usuario from "../models/usuario.js";
import bcrypt from "bcryptjs";

export const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.find();
        res.json(usuarios);
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        res.status(500).json({ error: "Error al obtener usuarios" });
    }
}

export const crearUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Revisar si ya existe un usuario con el mismo email
    const usuarioExistente = await Usuario.findOne({ email });
    if (usuarioExistente) {
      return res.status(400).json({ error: "El correo electrónico ya está en uso" });
    }
    // Crear nuevo usuario
    const nuevoUsuario = new Usuario(req.body);

    // Si no hay usuarios en la base de datos, asignar rol "admin"
    const totalUsuarios = await Usuario.countDocuments();
    if (totalUsuarios === 0) {
      nuevoUsuario.rol = "admin";
    } else {
      nuevoUsuario.rol = "cliente"; // o el rol por defecto que quieras
    }

    // Hashear la contraseña
    const salt = await bcrypt.genSalt(10);
    nuevoUsuario.password = await bcrypt.hash(password, salt);

    await nuevoUsuario.save();
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    console.error("Error al crear usuario:", error);
    res.status(500).json({ error: "Error al crear usuario" });
  }
};


export const loginUsuario = async (req, res) => {
    try {
        const { email, password } = req.body;
        const usuario = await Usuario.findOne({ email });
        if (!usuario) {
            return res.status(400).json({ error: "Credenciales inválidas" });
        }
        const esPasswordCorrecto = await bcrypt.compare(password, usuario.password);
        if (!esPasswordCorrecto) {
            return res.status(400).json({ error: "Credenciales inválidas" });
        }
        res.status(200).json({ message: "Inicio de sesión exitoso", usuario });
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
        res.status(500).json({ error: "Error al iniciar sesión" });
    }
}