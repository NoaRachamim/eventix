import { MenuAction, MenuActionData, User } from "@eventix/shared";
import { useTranslation } from "react-i18next";
import { addMenuAction, fetchMenuActions } from "../services/menuActionService";
import { useEffect, useState } from "react";
import { fetchAuthenticatedUser } from "../services/usersService";
import { useParams } from "react-router-dom";
import { toast } from 'react-toastify';
import { useSendSocketMessage } from "./hooks/useSendSocketMessage";

const UndoButton: React.FC = () => {
    const { t }: { t: (key: string) => string } = useTranslation();
    const [userId, setUserId] = useState<string | null>(null);
    const { eventId } = useParams<{ eventId: string }>();
    const { send: sendSocket } = useSendSocketMessage();
    const [menuActions, setMenuActions] = useState<MenuAction[]>([]);
    useEffect(() => {
        const getUser = async () => {
            const user: User = await fetchAuthenticatedUser();
            setUserId(user.id);
            const menuActions: MenuAction[] = await fetchMenuActions(eventId || "");
            setMenuActions(await fetchMenuActions(eventId || ""));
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
        setMenuActions(await fetchMenuActions(eventId || ""));
        if (!menuActions || menuActions.length === 0) {
            toast.error(t("undoAction.alerts.noAction"));
            return;
        }
        const menuActionsForThisUser = menuActions.filter(item => item.userId === userId);
        if (menuActionsForThisUser.length === 0) {
            toast.error(t("undoAction.alerts.noAction"));
            return;
        }

        try {
            await addMenuAction(menuAction);
            toast.success(t("undoAction.alerts.success"));
            sendSocket({
                type: 'dish',
                action: 'undo',
                payload: {
                }
            });
        } catch (err) {
            console.error("Error:", err);
            toast.error(`${err instanceof Error ? err.message : t("undoAction.alerts.error")}`);
        }
    }

    return (
        <div>
            <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded m-4"
                onClick={undoAction}
            >
                {t("undoAction.undoMainButton")}
            </button>
        </div>
    );
}
export default UndoButton;
