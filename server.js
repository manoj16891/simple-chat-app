const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

let users = {};

io.on('connection', (socket) => {

  // Username will be sent from the client
  socket.on('join', (username) => {
    users[socket.id] = username;

    socket.broadcast.emit('message', {
      user: 'system',
      text: `✨ ${username} joined the chat`
    });
  });

  socket.on('chatMessage', (msg) => {
    const user = users[socket.id];

    io.emit('message', {
      user: user,
      text: msg
    });
  });

  socket.on('disconnect', () => {
    const user = users[socket.id];

    if (user) {
      socket.broadcast.emit('message', {
        user: 'system',
        text: `🚪 ${user} left the chat`
      });
      delete users[socket.id];
    }
  });
});

http.listen(3000, () => {
  console.log('🚀 Server running at: http://localhost:3000');
});
