const express = require('express');
const cors = require('cors');
const app = express();
const usuariorutas = require('./vista/UsuarioRutas');
const productorutas = require('./vista/ProductoRutas');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/productos', productorutas);
app.use('/usuarios', usuariorutas);

app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});