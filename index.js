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
    res.render('planetas/MERCURIO');
    console.log('pagina mercurio cargada');
});

app.get('/venus', (req, res) => {
    res.render('planetas/VENUS');
    console.log('pagina venus cargada');
});

app.get('/tierra', (req, res) => {
    res.render('planetas/TIERRA');
    console.log('pagina tierra cargada');
});

app.get('/marte', (req, res) => {
    res.render('planetas/MARTE');
    console.log('pagina marte cargada');
});

app.get('/jupiter', (req, res) => {
    res.render('planetas/JUPITER');
    console.log('pagina jupiter cargada');
});

app.get('/saturno', (req, res) => {
    res.render('planetas/SATURNO');
    console.log('pagina saturno cargada');
});

app.get('/urano', (req, res) => {
    res.render('planetas/URANO');
    console.log('pagina urano cargada');
});

app.get('/neptuno', (req, res) => {
    res.render('planetas/NEPTUNO');
    console.log('pagina neptuno cargada');
});

const server = app.listen(4000, () => {
    console.log('listening to port 4000');
    console.log('hola mundo');
});


