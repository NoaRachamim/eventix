import React, { useState, useEffect } from "react";
import { putRequest, getRequest } from "../services/apiServices";
import { toast } from "react-toastify";

interface NotificationPreferences {
    notify_event_created: boolean;
    notify_event_updated: boolean;
    notify_reminder: boolean;
    notify_menu_changed: boolean;
    notify_delete_event:boolean;
}

export default function NotificationPreferencesModal({
    userId,
    onClose,
}: {
    userId: string;
    onClose: () => void;
}) {
    const [preferences, setPreferences] = useState<NotificationPreferences>({
        notify_event_created: false,
        notify_event_updated: false,
        notify_reminder: false,
        notify_menu_changed: false,
        notify_delete_event: false,
    });

    useEffect(() => {
        const toastId = "preferences-missing";

        getRequest<{ data: NotificationPreferences }>(
            `notification/notification-preferences/${userId}`
        )
            .then((res) => setPreferences(res.data))
            .catch(() => {
                if (!toast.isActive(toastId)) {
                    toast.error("לא הוגדרו עדיין", { toastId });
                }
            });
    }, [userId]);

    const handleChange = (key: keyof NotificationPreferences) => {
        setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSave = async () => {
        try {
            await putRequest(
                `notification/notification-preferences/${userId}`,
                preferences
            );
            toast.success("העדפות עודכנו בהצלחה");
            onClose();
        } catch (err: any) {
            console.error("שגיאה בשמירת ההעדפות:", err.response?.data || err.message);
            toast.error("שגיאה בשמירת ההעדפות");
        }
    };


    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md text-right">
                <h2 className="text-xl font-semibold mb-4 text-green-700">
                    העדפות קבלת מיילים
                </h2>

                <div className="flex flex-col gap-4">
                    {[
                        { key: "notify_event_created", label: "קבלת מייל על יצירת אירוע חדש" },
                        { key: "notify_event_updated", label: "קבלת מייל על שינוי פרטי אירוע" },
                        { key: "notify_reminder", label: "קבלת תזכורת לפני אירוע" },
                        { key: "notify_menu_changed", label: "עדכון על שינוי בתפריט" },
                        { key: "notify_delete_event", label: "קבלת מייל על מחיקת אירוע" },
                    ].map(({ key, label }) => (
                        <div key={key} className="flex items-center justify-between">
                            <span>{label}</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={preferences[key as keyof NotificationPreferences]}
                                    onChange={() =>
                                        handleChange(key as keyof NotificationPreferences)
                                    }
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-300 rounded-full peer dark:bg-gray-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] rtl:after:right-auto rtl:after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600" />
                            </label>
                        </div>
                    ))}
                </div>

                <div className="flex justify-end gap-2 mt-6">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                    >
                        ביטול
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                        שמור
                    </button>
                </div>
            </div>
        </div>
    );
}
