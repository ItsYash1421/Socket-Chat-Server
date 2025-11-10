const net = require('net');
const readline = require('readline');

const PORT = process.env.PORT || 4000;
const HOST = process.env.HOST || 'localhost';

const client = net.createConnection({ port: PORT, host: HOST }, () => {
  console.log('Connected to chat server!');
  console.log('Commands:');
  console.log('  LOGIN <username>  - Login with a username');
  console.log('  MSG <text>        - Send a message to everyone');
  console.log('  WHO               - List active users');
  console.log('  DM <user> <text>  - Send private message');
  console.log('  PING              - Test connection');
  console.log('  quit              - Disconnect\n');
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> '
});

client.setEncoding('utf8');

client.on('data', (data) => {
  // Clear current line and move cursor up
  process.stdout.clearLine(0);
  process.stdout.cursorTo(0);
  
  // Print server response
  process.stdout.write(data);
  
  // Show prompt again
  rl.prompt();
});

client.on('end', () => {
  console.log('\nDisconnected from server');
  process.exit(0);
});

client.on('error', (err) => {
  console.error('Connection error:', err.message);
  process.exit(1);
});

rl.prompt();

rl.on('line', (line) => {
  const input = line.trim();
  
  if (input.toLowerCase() === 'quit') {
    console.log('Goodbye!');
    client.end();
    return;
  }
  
  if (input) {
    client.write(input + '\n');
  }
  
  rl.prompt();
});

rl.on('close', () => {
  client.end();
});
