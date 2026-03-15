const express = require('express'); //importa o express
const router = require('./router'); //importa o arquivo de rota

const app = express(); //criado app


app.use(express.json());
app.use(router);    


// router.get('/tasks', (req, res) => res.status(200).send('Router ok'));


module.exports = app;

