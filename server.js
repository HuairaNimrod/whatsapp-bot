
require('dotenv').config();

const express = require('express');

const app = express();

app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.send('WhatsApp Bot is running!');
});

app.get('/status', (req, res) => {
    res.json({
        status: 'online',
        message: 'whatsapp bot is running'
    });
});

// Endpoint para recibir mensajes
app.post('/webhook', (req, res) => {
    console.log('Incoming message:');

    console.log(
        JSON.stringify(req.body, null, 2)
    );

    res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
