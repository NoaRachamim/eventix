import { WebSocketServer } from 'ws';

// יצירת WebSocket Server
export const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('🟢 Client connected');

  ws.on('message', (message) => {
    console.log('📨 Received from client:', message.toString());
    ws.send('✅ Message received!');
  });

  ws.on('close', () => {
    console.log('🔒 Client disconnected');
  });
});

// פונקציה לשליחת הודעה לכל המשתמשים
export const broadcastMessage = (message: any) => {
  const msg = JSON.stringify(message);

  wss.clients.forEach((client) => {
    if (client.readyState === client.OPEN) {
      client.send(msg);
    }
  });
};
if (require.main === module) {
  console.log('WebSocket server running on port 8080');
}