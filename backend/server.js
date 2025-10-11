const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const videoRoutes = require('./routes/videos');
const profileRoutes = require('./routes/profile');
const livestreamRoutes = require('./routes/livestream');

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/livestream', livestreamRoutes);

// WebRTC Signaling for live streaming
const rooms = {};

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-stream', ({ streamId, userId }) => {
    socket.join(streamId);
    if (!rooms[streamId]) rooms[streamId] = [];
    rooms[streamId].push(socket.id);
    
    // Notify others in the room
    socket.to(streamId).emit('user-joined', { userId, socketId: socket.id });
    
    // Send existing users to the new user
    socket.emit('existing-users', rooms[streamId].filter(id => id !== socket.id));
  });

  socket.on('signal', ({ to, signal }) => {
    io.to(to).emit('signal', { from: socket.id, signal });
  });

  socket.on('disconnect', () => {
    // Remove from all rooms
    Object.keys(rooms).forEach(streamId => {
      rooms[streamId] = rooms[streamId].filter(id => id !== socket.id);
      socket.to(streamId).emit('user-left', socket.id);
    });
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));