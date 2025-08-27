const modelo = require('../modelo/UsuarioModelo');

const obtenerUsuarios = (req, res) => {
  const usuarios = modelo.getAllUsuarios();
  res.json(usuarios);
};

const crearUsuarios = (req, res) => {
  const { t1 :idUsuario, t2 :identificacion, t3 :nombres,t4 :telefono,t5 : correo } = req.body;

  if (modelo.getUsuarioById(idUsuario)) {
    return res.status(400).json({ error: 'El Usuario ya existe' });
  }

  const nuevo = {
    idUsuario,
    identificacion,
    nombres,
    telefono,
    correo
  };

  const UsuarioCreado = modelo.addUsuario(nuevo);
  res.status(201).json(UsuarioCreado);
};

const actualizarUsuario = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  const actualizado = modelo.updateUsuario(id, data);
  if (!actualizado) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json(actualizado);
};

const eliminarUsuario = (req, res) => {
  const id = req.params.idUsuario;

  const eliminado = modelo.deleteUsuario(id);
  if (!eliminado) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json({ mensaje: 'Usuario eliminado', Usuario: eliminado });
};

module.exports = {
  obtenerUsuarios,
  crearUsuarios,
  actualizarUsuario,
  eliminarUsuario
};