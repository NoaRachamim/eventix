import { useEffect, useContext } from 'react';
import { SocketContext } from '../../App';
import { AssignedMenuItem, User } from '@eventix/shared/src';

export type WebSocketAction = 'assign' | 'unassign' | 'add' | 'update' | 'delete';
export type WebSocketType = 'dish' | 'category';

export type WebSocketPayload = {
  itemId: string;
  assignedUser?: {
    id: string;
    name?: string;
  };
  name?: string;
  notes?: string;
  tags?: string[];
  categoryId?: string;
  position?: number;
};

export type WebSocketMessage = {
  type: WebSocketType;
  action: WebSocketAction;
  payload: WebSocketPayload;
};

export function useSocketListener(
  setAssignedMenuItems: React.Dispatch<React.SetStateAction<AssignedMenuItem[] | null>>
) {
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket) return;

    socket.onmessage = (event: MessageEvent) => {
      if (!event.data) return;

      try {
        const message: WebSocketMessage = JSON.parse(event.data);
        const { type, action, payload } = message;

        if (!payload?.itemId) return;

        if (type === 'dish') {
          switch (action) {
            case 'assign':
              setAssignedMenuItems(prev =>
                prev?.map(i =>
                  i.item.id === payload.itemId
                    ? {
                        ...i,
                        assignedUser: {
                          ...(i.assignedUser ?? {
                            id: payload.assignedUser?.id ?? '',
                            email: '',
                            role: 'user',
                            language: 'he',
                            createdAt: new Date(),
                            updatedAt: new Date(),
                            imageUrl: '',
                            profile_image: '',
                            passwordHash: '',
                            googleId: '',
                            dietaryRestrictions: []
                          }),
                          name: payload.assignedUser?.name ?? ''
                        }
                      }
                    : i
                ) ?? []
              );
              break;

            case 'unassign':
              setAssignedMenuItems(prev =>
                prev?.map(i =>
                  i.item.id === payload.itemId
                    ? { ...i, assignedUser: undefined }
                    : i
                ) ?? []
              );
              break;

            case 'update':
              setAssignedMenuItems(prev =>
                prev?.map(i =>
                  i.item.id === payload.itemId
                    ? { ...i, item: { ...i.item, ...payload } }
                    : i
                ) ?? []
              );
              break;

            case 'delete':
              setAssignedMenuItems(prev =>
                prev?.filter(i => i.item.id !== payload.itemId) ?? []
              );
              break;

            default:
              break;
          }
        }

        if (type === 'category') {
          switch (action) {
            case 'delete':
              setAssignedMenuItems(prev =>
                prev?.filter(i => i.item.id !== payload.itemId) ?? []
              );
              break;

            case 'add':
              // לעתיד
              break;

            default:
              break;
          }
        }
      } catch (err) {
        console.error('❗ שגיאה בפענוח הודעת WebSocket:', err);
      }
    };
  }, [socket, setAssignedMenuItems]);
}
