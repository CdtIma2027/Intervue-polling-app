const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "http://localhost:3000", methods: ["GET", "POST"] } });

let pollState = { question: null, options: [], votes: {} };
let pollTimer;
let connectedStudents = {};
let teacherSocketId = null;

io.on('connection', (socket) => {
  console.log(`✅ A user connected: ${socket.id}`);

  socket.on('teacher:identify', () => {
    teacherSocketId = socket.id;
    console.log(`[SERVER] Teacher identified with socket ID: ${teacherSocketId}`);
    io.to(teacherSocketId).emit('server:student-list-update', connectedStudents);
  });

  if (pollState.question) {
    socket.emit('server:new-question', { question: pollState.question, options: pollState.options });
    socket.emit('server:update-results', pollState.votes);
  }

  socket.on('teacher:ask-question', (data) => {
    console.log(`[SERVER] Received teacher:ask-question`);
    clearInterval(pollTimer);
    pollState = {
      question: data.question,
      options: data.options,
      votes: data.options.reduce((acc, option) => ({ ...acc, [option]: 0 }), {}),
    };
    io.emit('server:new-question', { question: pollState.question, options: pollState.options });
    io.emit('server:update-results', pollState.votes);
    let timeLeft = data.timeLimit || 60;
    io.emit('server:timer-update', timeLeft);
    pollTimer = setInterval(() => {
      timeLeft--;
      io.emit('server:timer-update', timeLeft);
      if (timeLeft <= 0) {
        clearInterval(pollTimer);
        io.emit('server:poll-ended');
        try {
          const polls = JSON.parse(fs.readFileSync('db.json', 'utf-8'));
          polls.push({ ...pollState, endedAt: new Date() });
          fs.writeFileSync('db.json', JSON.stringify(polls, null, 2));
        } catch (error) { console.error('Failed to save poll:', error); }
      }
    }, 1000);
  });

  socket.on('student:submit-answer', (answer) => {
    if (pollState.votes.hasOwnProperty(answer)) {
      pollState.votes[answer]++;
      io.emit('server:update-results', pollState.votes);
    }
  });

  socket.on('student:join', (data) => {
    connectedStudents[socket.id] = data.name;
    console.log(`[SERVER] Student ${data.name} joined. Total students: ${Object.keys(connectedStudents).length}`);
    if (teacherSocketId) {
      io.to(teacherSocketId).emit('server:student-list-update', connectedStudents);
    }
  });
  
  socket.on('teacher:remove-student', (studentId) => {
    const studentSocket = io.sockets.sockets.get(studentId);
    if (studentSocket) studentSocket.disconnect(true);
  });

  socket.on('chat:send-message', (messageData) => {
    io.emit('chat:new-message', { ...messageData, timestamp: new Date() });
  });

  socket.on('disconnect', () => {
    console.log(`❌ User disconnected: ${socket.id}`);
    if (connectedStudents[socket.id]) {
      delete connectedStudents[socket.id];
      if (teacherSocketId) {
        io.to(teacherSocketId).emit('server:student-list-update', connectedStudents);
      }
    }
  });
});

app.get('/api/past-polls', (req, res) => {
  try {
    const polls = JSON.parse(fs.readFileSync('db.json', 'utf-8'));
    res.status(200).json(polls.reverse());
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve polls.' });
  }
});

const PORT = 4000;
server.listen(PORT, () => console.log(`🚀 Server is running on http://localhost:${PORT}`));