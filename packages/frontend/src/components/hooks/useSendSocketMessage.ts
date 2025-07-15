import { useContext } from 'react';
import { SocketContext } from '../../App';

// טיפוס פעולה אפשרי לשידור
export type WebSocketAction =
  | 'add'
  | 'update'
  | 'delete'
  | 'assign'
  | 'unassign';

// טיפוס המבנה הכללי של הודעה
export interface SocketMessage {
  type: string;
  action: WebSocketAction;
  payload: any;
}

export function useSendSocketMessage() {
  const socket = useContext(SocketContext);

  const send = ({ type, action, payload }: SocketMessage) => {
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      console.warn('🔌 WebSocket לא מחובר');
      return false;
    }

    try {
      socket.send(JSON.stringify({ type, action, payload }));
      return true;
    } catch (err) {
      console.error('❗ שגיאה בשליחת הודעה:', err);
      return false;
    }
  };

  const isConnected = socket?.readyState === WebSocket.OPEN;

  return {
    send,
    isConnected,
  };
}
