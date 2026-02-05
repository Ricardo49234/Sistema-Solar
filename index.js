const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(path.join(__dirname, 'views/planetas')));

// set EJS as templating engine
app.set('view engine', 'ejs');

// Ruta principal
app.get('/', (req, res) => {
    res.render('planetas/planetas');
    console.log('pagina planetas cargada');
});

app.get('/mercurio', (req, res) => {
    res.render('planetas/mercurio');
    console.log('pagina mercurio cargada');
});

app.get('/venus', (req, res) => {
    res.render('planetas/venus');
    console.log('pagina venus cargada');
});

app.get('/tierra', (req, res) => {
    res.render('planetas/tierra');
    console.log('pagina tierra cargada');
});

app.get('/marte', (req, res) => {
    res.render('planetas/marte');
    console.log('pagina marte cargada');
});

app.get('/jupiter', (req, res) => {
    res.render('planetas/jupiter');
    console.log('pagina jupiter cargada');
});

app.get('/saturno', (req, res) => {
    res.render('planetas/saturno');
    console.log('pagina saturno cargada');
});

app.get('/urano', (req, res) => {
    res.render('planetas/urano');
    console.log('pagina urano cargada');
});

app.get('/neptuno', (req, res) => {
    res.render('planetas/neptuno');
    console.log('pagina neptuno cargada');
});

const server = app.listen(4000, () => {
    console.log('listening to port 4000');
    console.log('hola mundo');
});


