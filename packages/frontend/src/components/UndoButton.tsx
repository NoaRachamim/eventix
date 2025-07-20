import { MenuAction, MenuActionData, User } from "@eventix/shared";
import { useTranslation } from "react-i18next";
import { addMenuAction, fetchMenuActions } from "../services/menuActionService";
import { useEffect, useState } from "react";
import { fetchAuthenticatedUser } from "../services/usersService";
import { useParams } from "react-router-dom";

const UndoButton: React.FC = () => {
    const { t }: { t: (key: string) => string } = useTranslation();
    const [userId, setUserId] = useState<string | null>(null);
    const { eventId } = useParams<{ eventId: string }>();
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        const getUser = async () => {
            const user: User = await fetchAuthenticatedUser();
            setUserId(user.id);
        }
        getUser();
    }, []);

    const menuActionData: MenuActionData = {
        itemId: "",
        name: "",
        position: 0,
        isCategory: false
    };

    const menuAction: MenuAction = {
        id: "",
        eventId: eventId || "",
        userId: userId || "",
        actionType: 'undo_action',
        actionData: menuActionData,
        timestamp: new Date()
    };

    const undoAction = async () => {
        const menuActions: MenuAction[] = await fetchMenuActions(eventId || "");
        if (!menuActions || menuActions.length === 0) {
            setMessage(t("undoAction.alerts.noAction"));
            return;
        }

        const menuActionsForThisUser = menuActions.filter(item => item.userId === userId);
        if (menuActionsForThisUser.length === 0) {
            setMessage(t("undoAction.alerts.noAction"));
            return;
        }

        try {
            await addMenuAction(menuAction);
            setMessage("Canceled successfully");
        } catch (err) {
            console.error("Error:", err);
            setMessage("Error: " + err);
        }
    }

    return (
        <div>
            <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded m-4"
                onClick={undoAction}
            >
                {t("undoAction.undoMainButton")}
            </button>
            {message && <div className="message">{message}</div>}
        </div>
    );
}
export default UndoButton;


