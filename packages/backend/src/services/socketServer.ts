// server.ts או websocket.ts
import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 }); // את יכולה לבחור פורט אחר אם צריך

wss.on('connection', (ws) => {
  console.log('Client connected');

  ws.on('message', (message) => {
    console.log('Received:', message.toString());

    // החזרה שההודעה התקבלה
    ws.send('Message received!');
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});
