import { useEffect, useState } from "react";
import { checkPermission, UseHandleMenuActionFunction } from "../services/apiServices";
import { MenuActionType } from "@eventix/shared";
import Cookies from "js-cookie";

const FronRemovebutton = ({
    dish,
    eventId,
    onClose,
    onUpdate,
}: {
    dish: any;
    eventId: string;
    onClose?: () => void;
    onUpdate?: () => void;
}) => {
    const [canEditOrRemove, setCanEditOrRemove] = useState<boolean | null>(null);
    const userId = Cookies.get('userId') || '2760da30-1ae2-460d-b8ef-14a78f59da72';
    const myAction: MenuActionType = 'remove_dish';
    const today: Date = new Date();

    useEffect(() => {
        const check = async () => {
            const hasPermission = await checkPermission(eventId, userId);
            setCanEditOrRemove(hasPermission);
        };
        check();
    }, [eventId, userId]);

    const RemoveDish = async () => {
        try {
            const Removedish = {
                id: dish.id,
                eventId: eventId,
                userId,
                actionType: myAction,
                actionData: {
                    itemId: dish.id,
                    name: dish.name,
                    notes: dish.notes,
                    tags: dish.tags,
                    assignedTo: userId,
                    categoryId: dish.categoryId,
                    position: dish.position,
                    newPosition: dish.newPosition,
                    isCategory: false,
                },
                timestamp: today
            };
            const result = await UseHandleMenuActionFunction(Removedish, userId);
            if (result)
                alert("המנה נמחקה בהצלחה");
            onClose?.();
            onClose?.();
        } catch (error) {
            console.error("שגיאה במחיקה:", error);
        }
    };

    if (canEditOrRemove === null) return <div>טוען הרשאות...</div>;
    if (!canEditOrRemove) return <div>אין לך הרשאה למחוק את המנה הזו</div>;

    return (
        <>
            <h1>האם אתה בטוח שברצונך למחוק את המנה?</h1>
            <div style={{
                display: 'flex',
                gap: '10px',
                justifyContent: 'center',
                marginTop: '20px',
            }}>
                <button onClick={RemoveDish} style={{
                    padding: '10px 20px',
                    border: '2px solid #007bff',
                    borderRadius: '8px',
                    backgroundColor: '#f0f8ff',
                    color: '#007bff',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                }}>כן</button>
                <button onClick={onClose} style={{
                    padding: '10px 20px',
                    border: '2px solid #007bff',
                    borderRadius: '8px',
                    backgroundColor: '#f0f8ff',
                    color: '#007bff',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                }}>לא</button>
            </div>
        </>
    );
};

export default FronRemovebutton;