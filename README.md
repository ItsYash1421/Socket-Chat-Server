# TCP Chat Server

A simple TCP chat server built with Node.js standard library that supports multiple concurrent users, real-time messaging, and various chat commands.

> **🚀 Quick Start**: See [QUICKSTART.md](QUICKSTART.md) to get running in 30 seconds!

## Features

- Multiple concurrent connections (tested with 10+ users)
- Username-based login system
- Real-time message broadcasting
- Private messaging (DM)
- Active user listing
- Heartbeat (PING/PONG)
- Clean disconnect notifications

## Requirements

- Node.js (v12 or higher)
- No external dependencies - uses only Node.js standard library

## Installation

No installation needed! Just clone and run.

```bash
# Clone or download the files
# Navigate to the directory
cd tcp-chat-server
```

## Quick Start

### Step 1: Start the Server

Open a terminal and run:
```bash
node server.js
```

You should see:
```
Chat server listening on port 4000
```

### Step 2: Connect Clients

Open **another terminal** (keep the server running) and connect a client:

**Option A: Use the provided client (recommended)**
```bash
node client.js
```

**Option B: Use netcat**
```bash
nc localhost 4000
```

**Option C: Use telnet**
```bash
telnet localhost 4000
```

### Step 3: Login and Chat

Once connected, type:
```
LOGIN Yash
```

You should see `OK`. Now you can chat:
```
MSG Hello everyone!
```

### Testing Multiple Users

Open 3-4 terminals:
- **Terminal 1**: Run `node server.js` (server)
- **Terminal 2**: Run `node client.js` and login as "Yash"
- **Terminal 3**: Run `node client.js` and login as "Naman"
- **Terminal 4**: Run `node client.js` and login as "Yudi"

Now chat between them!

### Custom Port

```bash
PORT=5000 node server.js
```

Then connect with:
```bash
PORT=5000 node client.js
```

## Protocol Commands

### 1. Login (Required First)
```
LOGIN <username>
```
Response:
- `OK` - Login successful
- `ERR username-taken` - Username already in use
- `ERR invalid-username` - Username is empty

### 2. Send Message
```
MSG <text>
```
Broadcasts to all users as: `MSG <username> <text>`

### 3. List Active Users
```
WHO
```
Returns: `USER <username>` for each connected user

### 4. Private Message
```
DM <username> <text>
```
Sends private message to specific user

### 5. Heartbeat
```
PING
```
Response: `PONG`

## Example Usage

### Terminal 1: Start Server
```bash
$ node server.js
Chat server listening on port 4000
New connection from ::ffff:127.0.0.1
User Naman logged in
New connection from ::ffff:127.0.0.1
User Yudi logged in
```

### Terminal 2: Client 1 (Naman)
```bash
$ node client.js
Connected to chat server!
> LOGIN Naman
OK
> MSG hi everyone!
> MSG how are you?
MSG Yudi hello Naman!
> WHO
USER Naman
USER Yudi
> DM Yudi hey, private message!
DM-SENT Yudi
INFO Yudi disconnected
> quit
Goodbye!
```

### Terminal 3: Client 2 (Yudi)
```bash
$ node client.js
Connected to chat server!
> LOGIN Yudi
OK
INFO Naman joined
MSG Naman hi everyone!
MSG Naman how are you?
> MSG hello Naman!
DM Naman hey, private message!
> PING
PONG
> quit
```

### Terminal 4: Testing Duplicate Username
```bash
$ node client.js
Connected to chat server!
> LOGIN Naman
ERR username-taken
> LOGIN Alice
OK
MSG Naman hi everyone!
MSG Naman how are you!
MSG Yudi hello Naman!
> MSG hey everyone!
```

## Example Session Output

**Server Console:**
```
Chat server listening on port 4000
New connection from ::ffff:127.0.0.1
User Naman logged in
New connection from ::ffff:127.0.0.1
User Yudi logged in
New connection from ::ffff:127.0.0.1
User Alice logged in
User Yudi disconnected
```

**Client Flow:**
1. Connect to server
2. Send `LOGIN <username>` to authenticate
3. Send `MSG <text>` to chat with everyone
4. Use `WHO` to see active users
5. Use `DM <user> <text>` for private messages

## Features Implemented

✅ TCP socket server on port 4000 (configurable)  
✅ Multiple concurrent connections  
✅ Username-based login with duplicate checking  
✅ Real-time message broadcasting  
✅ Clean disconnect notifications  
✅ WHO command - list active users  
✅ DM command - private messaging  
✅ PING/PONG heartbeat  

## Screen Recording

[Insert your screen recording link here]

Example: https://www.loom.com/share/your-video-id

## Project Structure

```
tcp-chat-server/
├── server.js          # Main chat server
├── client.js          # Test client (optional, for easy testing)
├── package.json       # Project configuration
├── README.md          # This file
├── TESTING.md         # Detailed testing guide
├── test-chat.sh       # Quick test helper script
└── .gitignore         # Git ignore file
```

## Technical Details

- Built with Node.js `net` module (standard library only)
- Handles multiple concurrent connections using Node.js event loop
- Implements proper buffer handling for TCP streams
- Graceful error handling and cleanup
- No external dependencies or frameworks
- Includes test client for easy testing

## Testing

### Quick Verification

To verify the server works:

1. **Terminal 1** - Start server:
```bash
node server.js
```

2. **Terminal 2** - Run verification:
```bash
npm run verify
```

### Manual Testing

Open multiple terminal windows:

```bash
# Terminal 1 - Server
node server.js

# Terminal 2 - Client 1
node client.js

# Terminal 3 - Client 2
node client.js

# Terminal 4 - Client 3
node client.js
```

Then login and chat in each client terminal.

See [TESTING.md](TESTING.md) for detailed testing scenarios.  
See [DEMO.md](DEMO.md) for screen recording instructions.  
See [EXAMPLES.md](EXAMPLES.md) for complete usage examples.

## Deployment

### Local Testing
The server runs locally on `localhost:4000` by default.

### Remote Deployment (Optional)
To deploy on a remote server:

1. Upload files to your server
2. Run: `node server.js`
3. Ensure port 4000 is open in firewall
4. Connect using: `nc <server-ip> 4000`

## Error Handling

The server handles:
- Invalid commands
- Duplicate usernames
- Network errors
- Client disconnections
- Malformed messages

## License

ISC
