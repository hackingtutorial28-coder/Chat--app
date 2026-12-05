const express = require('express');
const http = require('http');
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve your HTML file
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Real-time chat logic
io.on('connection', (socket) => {
  console.log('A user connected');
  
  socket.on('chat message', (msg) => {
    io.emit('chat message', msg); // Send message to everyone
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// CRITICAL: Pterodactyl requires you to use the PORT it assigns
const PORT = process.env.SERVER_PORT || 3000; 
server.listen(PORT, () => {
  console.log(`Chat server listening on port ${PORT}`);
});
