const express = require('express');
const app = express();
const port = 8080;

app.get('/', (req, res) => {
  res.send('¡Hola! Servidor funcionando');
});

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});