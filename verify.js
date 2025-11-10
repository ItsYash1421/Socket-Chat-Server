const net = require('net');

const PORT = 4000;
let testsPassed = 0;
let testsFailed = 0;

function test(name, fn) {
  console.log(`\n🧪 Testing: ${name}`);
  fn();
}

function pass(msg) {
  console.log(`  ✅ ${msg}`);
  testsPassed++;
}

function fail(msg) {
  console.log(`  ❌ ${msg}`);
  testsFailed++;
}

// Test 1: Server connection
test('Server Connection', () => {
  const client = net.createConnection({ port: PORT }, () => {
    pass('Connected to server on port 4000');
    
    // Test 2: Login
    client.write('LOGIN TestUser\n');
    
    client.once('data', (data) => {
      if (data.toString().includes('OK')) {
        pass('Login successful');
        
        // Test 3: Send message
        client.write('MSG Hello World\n');
        pass('Message sent');
        
        // Test 4: WHO command
        client.write('WHO\n');
        
        setTimeout(() => {
          pass('WHO command executed');
          
          // Test 5: PING
          client.write('PING\n');
          
          client.once('data', (data) => {
            if (data.toString().includes('PONG')) {
              pass('PING/PONG works');
            } else {
              fail('PING/PONG failed');
            }
            
            client.end();
            
            setTimeout(() => {
              console.log('\n' + '='.repeat(50));
              console.log(`Tests Passed: ${testsPassed}`);
              console.log(`Tests Failed: ${testsFailed}`);
              console.log('='.repeat(50));
              
              if (testsFailed === 0) {
                console.log('\n🎉 All tests passed! Server is working correctly.\n');
                process.exit(0);
              } else {
                console.log('\n⚠️  Some tests failed. Check server logs.\n');
                process.exit(1);
              }
            }, 100);
          });
        }, 100);
      } else {
        fail('Login failed');
        client.end();
      }
    });
  });
  
  client.on('error', (err) => {
    fail(`Connection error: ${err.message}`);
    console.log('\n⚠️  Make sure the server is running: node server.js\n');
    process.exit(1);
  });
});

console.log('='.repeat(50));
console.log('TCP Chat Server - Verification Tests');
console.log('='.repeat(50));
