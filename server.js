const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const PORT = 3000;

const app = express();

app.use(cors());
const httpServer = http.createServer(app);
const io = new Server(httpServer, {
    cors: { origin: '*' }
});

let messages = [];

io.on('connection', (socket) => {
    console.log('Um usuário se conectou.', socket.id)

    socket.emit('historico', messages);

    socket.on('mensagem', (msg) =>{
        messages.push(msg);
        console.log('Mensagem recebida:', msg);
        io.emit('mensagem', msg);
    });

    socket.on('disconnect', () => console.log('Um usuário se desconectou', socket.id));
});


httpServer.listen(PORT, () => console.log(`Listening on port ${PORT}`));
