const net = require('net');

const PORT = process.env.PORT || 4000;

class ChatServer {
  constructor() {
    this.clients = new Map(); 
    this.usernames = new Set();
  }

  start() {
    const server = net.createServer((socket) => this.handleConnection(socket));
    
    server.listen(PORT, () => {
      console.log(`Chat server listening on port ${PORT}`);
    });

    server.on('error', (err) => {
      console.error('Server error:', err);
    });
  }

  handleConnection(socket) {
    console.log('New connection from', socket.remoteAddress);
    
    let client = { username: null, lastActivity: Date.now() };
    this.clients.set(socket, client);

    socket.setEncoding('utf8');
    
    let buffer = '';
    
    socket.on('data', (data) => {
      buffer += data;
      let lines = buffer.split('\n');
      buffer = lines.pop(); 
      
      lines.forEach(line => {
        line = line.trim();
        if (line) {
          this.handleMessage(socket, client, line);
        }
      });
    });

    socket.on('end', () => {
      this.handleDisconnect(socket, client);
    });

    socket.on('error', (err) => {
      console.error('Socket error:', err.message);
      this.handleDisconnect(socket, client);
    });
  }

  handleMessage(socket, client, message) {
    client.lastActivity = Date.now();

    if (!client.username) {
      
      if (message.startsWith('LOGIN ')) {
        const username = message.substring(6).trim();
        
        if (!username) {
          socket.write('ERR invalid-username\n');
          return;
        }

        if (this.usernames.has(username)) {
          socket.write('ERR username-taken\n');
          return;
        }

        client.username = username;
        this.usernames.add(username);
        socket.write('OK\n');
        console.log(`User ${username} logged in`);
        
       
        this.broadcast(`INFO ${username} joined\n`, socket);
      } else {
        socket.write('ERR must-login-first\n');
      }
      return;
    }

   
    if (message.startsWith('MSG ')) {
      const text = message.substring(4).trim();
      if (text) {
        this.broadcast(`MSG ${client.username} ${text}\n`);
      }
    } else if (message === 'WHO') {
      this.clients.forEach((c) => {
        if (c.username) {
          socket.write(`USER ${c.username}\n`);
        }
      });
    } else if (message.startsWith('DM ')) {
      const parts = message.substring(3).trim().split(' ');
      const targetUsername = parts[0];
      const text = parts.slice(1).join(' ').trim();
      
      if (!text) {
        socket.write('ERR invalid-dm-format\n');
        return;
      }

      let found = false;
      this.clients.forEach((c, s) => {
        if (c.username === targetUsername) {
          s.write(`DM ${client.username} ${text}\n`);
          found = true;
        }
      });

      if (found) {
        socket.write(`DM-SENT ${targetUsername}\n`);
      } else {
        socket.write(`ERR user-not-found\n`);
      }
    } else if (message === 'PING') {
      socket.write('PONG\n');
    } else {
      socket.write('ERR unknown-command\n');
    }
  }

  handleDisconnect(socket, client) {
    if (client.username) {
      console.log(`User ${client.username} disconnected`);
      this.usernames.delete(client.username);
      this.broadcast(`INFO ${client.username} disconnected\n`, socket);
    }
    this.clients.delete(socket);
  }

  broadcast(message, excludeSocket = null) {
    this.clients.forEach((client, socket) => {
      if (client.username && socket !== excludeSocket) {
        socket.write(message);
      }
    });
  }
}

const chatServer = new ChatServer();
chatServer.start();
