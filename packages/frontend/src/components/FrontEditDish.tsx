import React from "react";
import { useEffect, useState } from "react";
import { checkPermission, UseHandleMenuActionFunction } from "../services/apiServices";
import { MenuActionType } from "@eventix/shared";
import { fetchAuthenticatedUser } from "../services/usersService";
import { User } from "@eventix/shared/src";
import { useSendSocketMessage } from "../components/hooks/useSendSocketMessage";

const FrontEditDishForm = ({ dish, eventId, onClose }: {
    dish: any;
    eventId: string;
    onClose?: () => void;
}) => {
    const [canEditOrRemove, setCanEditOrRemove] = useState<boolean | null>(null);
    const [Tags, setTags] = useState<string[]>(dish.tags || []);
    const [dishName, setDishName] = useState(dish.name || '');
    const [dishNotes, setDishNotes] = useState(dish.notes || '');
    const [userId, setUser] = useState<User | null>(null);
    const myAction: MenuActionType = 'update_dish';
    const today: Date = new Date();
    const [showNoPermission, setShowNoPermission] = useState(false);
    const { send: sendSocketMessage } = useSendSocketMessage(); //  הפעלת השידור

    useEffect(() => {
        const init = async () => {
            try {
                const u = await fetchAuthenticatedUser();
                setUser(u);
                const hasPermission = await checkPermission(eventId, u?.id ?? '');
                setCanEditOrRemove(hasPermission);

                if (!hasPermission) {
                    setShowNoPermission(true);
                    const timer = setTimeout(() => {
                        onClose?.();
                    }, 1000);
                    return () => clearTimeout(timer);
                }
            } catch (err) {
                console.error('Failed to fetch user or permission:', err);
                setUser(null);
            }
        };
        init();
    }, [eventId]);

    const toggleTags = (value: string) => {
        setTags(prev => prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]);
    };

    const SaveChanges = async () => {
        try {
            const userIdStr = userId?.id ?? '';
            const updatedRow = {
                id: dish.id,
                eventId: eventId,
                userId: userIdStr,
                actionType: myAction,
                actionData: {
                    itemId: dish.id,
                    name: dishName,
                    notes: dishNotes,
                    tags: Tags,
                    assignedTo: userIdStr,
                    categoryId: dish.categoryId,
                    position: dish.position,
                    newPosition: dish.newPosition,
                    isCategory: false,
                },
                timestamp: today
            };

            const result = await UseHandleMenuActionFunction(updatedRow, userIdStr);

            if (result) {
                alert("השינויים נשמרו בהצלחה");

                //  שידור WebSocket לצד ה־Client
                sendSocketMessage({
                    type: dish.isCategory ? 'category' : 'dish',
                    action: 'update',
                    payload: {
                        itemId: dish.id,
                        name: dishName,
                        notes: dishNotes,
                        tags: Tags,
                        categoryId: dish.categoryId,
                        position: dish.position
                    }
                });
            }

            onClose?.();
        } catch (error) {
            console.error("שגיאה בשמירה:", error);
        }
    };

    if (canEditOrRemove === null) return <div>טוען הרשאות...</div>;
    if (showNoPermission) return <div>אין הרשאה לעריכה</div>;

    return (
        <div style={{
            border: "1px solid #ccc",
            borderRadius: "12px",
            padding: "20px",
            marginTop: "20px",
            maxWidth: "500px",
            marginInline: "auto",
            backgroundColor: "#fdfdfd",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
        }}>
            <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>עריכת מנה</h3>

            <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "5px" }}>שם מנה:</label>
                <input
                    type="text"
                    value={dishName}
                    onChange={(e) => setDishName(e.target.value)}
                    placeholder="הכנס שם מנה"
                    style={{
                        width: "100%",
                        padding: "8px",
                        border: "1px solid #ccc",
                        borderRadius: "6px"
                    }}
                />
            </div>

            <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "5px" }}>הערות:</label>
                <input
                    type="text"
                    value={dishNotes}
                    onChange={(e) => setDishNotes(e.target.value)}
                    placeholder="הכנס הערות"
                    style={{
                        width: "100%",
                        padding: "8px",
                        border: "1px solid #ccc",
                        borderRadius: "6px"
                    }}
                />
            </div>

            <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", fontWeight: "bold", marginBottom: "10px" }}>תגיות:</label>
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                }}>
                    {["Gluten", "peanuts", "soya", "milk", "eggs", "kosher", "vegan"].map(tag => (
                        <label key={tag} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            minWidth: '120px',
                            border: '1px solid #ccc',
                            padding: '5px 10px',
                            borderRadius: '6px',
                            backgroundColor: '#f9f9f9'
                        }}>
                            <input
                                type="checkbox"
                                checked={Tags.includes(tag)}
                                onChange={() => toggleTags(tag)}
                            />
                            {tag}
                        </label>
                    ))}
                </div>
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '20px',
                marginTop: '20px'
            }}>
                <button onClick={SaveChanges} style={{
                    padding: '10px 20px',
                    border: '2px solid #007bff',
                    borderRadius: '8px',
                    backgroundColor: '#f0f8ff',
                    color: '#007bff',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)'
                }}>שמור</button>

                <button onClick={onClose} style={{
                    padding: '10px 20px',
                    border: '2px solid #dc3545',
                    borderRadius: '8px',
                    backgroundColor: '#fff0f0',
                    color: '#dc3545',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)'
                }}>ביטול</button>
            </div>
        </div>
    );
};

export default FrontEditDishForm;
