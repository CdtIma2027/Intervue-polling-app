// client/src/socket.js

import { io } from 'socket.io-client';

// The URL of our backend server
const URL = 'http://localhost:4000';

export const socket = io(URL);