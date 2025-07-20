import { useEffect, useState } from "react";
import { AssignedMenuItem, MenuActionData, MenuActionType, User } from "@eventix/shared";
import { MenuAction } from "@eventix/shared/src";
import { useParams } from "react-router-dom";
import { addMenuAction } from "../services/menuActionService";
import { useTranslation } from "react-i18next";
import i18n from "../i18n/i18n";
import { fetchAuthenticatedUser } from "../services/usersService";
import { ToastContainer, toast } from 'react-toastify';

interface AddCategoryButtonProps {
    assignedMenuItemsProps: AssignedMenuItem[] | null;
    refresh: (assignedMenuItem: AssignedMenuItem) => void;
}
const AddCategoryButton: React.FC<AddCategoryButtonProps> = ({ assignedMenuItemsProps, refresh }) => {
    const [isClicked, setIsClicked] = useState(false);
    const [inputValue, setInputValue] = useState<string | null>(null);
    const [incorrectInput, setIncorrectInput] = useState<string | null>(null);
    const { t }: { t: (key: string) => string } = useTranslation();
    const [userId, setUserId] = useState<string | null>(null);
    const [send, setSending] = useState<boolean>(false);
    const { eventId } = useParams<{ eventId: string }>();
    useEffect(() => {
        if (incorrectInput) {
            checkAndSendInputValue();
        }
    }, [i18n.language]);
    useEffect(() => {
        const getUser = async () => {
            const user: User = await fetchAuthenticatedUser();
            setUserId(user.id);
        }
        getUser();
    }, [])
    const getLastPosition: () => number = () => {
        let maxPosition: number = 0;
        assignedMenuItemsProps?.forEach((item) => {
            if (item.item.isCategory && item.item.position > maxPosition)
                maxPosition = item.item.position;
        });
        return maxPosition;
    }
    const checkAndSendInputValue = () => {
        if (inputValue == null || inputValue == "")
            setIncorrectInput(t('addCategory.inCorrectInput.nothing'));
        else {
            if (inputValue.length == 1)
                setIncorrectInput(t('addCategory.inCorrectInput.short'));
            else {
                if (!/^[\u0590-\u05FFa-zA-Z]/.test(inputValue))
                    setIncorrectInput(t('addCategory.inCorrectInput.startDigit'))
                else {
                    setIncorrectInput(null);
                    addCategorySend(inputValue);
                }
            }
        }
    }
    const addCategorySend = async (nameCategory: string) => {
        try {
            setSending(true);
            if (!eventId) {
                throw new Error(t('addCategory.alert.unknownEvent'));
            }
            if (!userId) {
                throw new Error(t('addCategory.alert.unknownUser'));
            }
            const menuActionData: MenuActionData = {
                itemId: "",
                name: nameCategory,
                position: getLastPosition() + 1,
                isCategory: true
            };
            const menuAction: MenuAction = {
                id: "",
                eventId: eventId,
                userId: userId,
                actionType: 'add_category',
                actionData: menuActionData,
                timestamp: new Date()
            }
            const menuActionResponse: boolean = await addMenuAction(menuAction);
            toast.success(t('addCategory.alert.success'));
            const menuItem: AssignedMenuItem = {
                assignedUser: undefined,
                item: {
                    id: "",
                    name: nameCategory,
                    notes: undefined,
                    tags: [],
                    assignedTo: undefined,
                    categoryId: undefined,
                    position: menuActionData.position ? menuActionData.position : 1,
                    isCategory: true,
                    createdAt: menuAction.timestamp,
                    updatedAt: menuAction.timestamp
                }
            };
            refresh(menuItem);
        }
        catch (err) {
            toast.error(`${t('addCategory.alert.error')} ${err instanceof Error && err.message}`);
            console.error('Failed to add category:', err);
        }
        finally {
            setIsClicked(false);
            setInputValue(null);
            setSending(false);
        }
    }
    return (
        <>
            {isClicked ? (send ? (<div className="fixed inset-0 flex items-center justify-center">
                <svg className="animate-spin h-8 w-8 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
            </div>
            ) :
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                    <div className="bg-gray-100 border border-green-400 text-green-700 rounded shadow-lg p-6 m-4 w-full max-w-md">
                        <div className="mb-4">
                            <label className="block text-green-700 text-sm font-bold mb-2">
                                {t('addCategory.insertNewCategory')}
                            </label>
                            <input type="text" placeholder={t('addCategory.newCategoryPlaceholder')}
                                onKeyDown={(event) => { if (event.key === 'Enter') checkAndSendInputValue() }}
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                onChange={
                                    (event) => setInputValue(event.currentTarget.value)
                                } />
                            <p className="text-red-500 text-sm font-bold italic">{incorrectInput}</p>
                        </div>
                        <div className="inline-flex">
                            <button onClick={checkAndSendInputValue} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-l">
                                {t('addCategory.addButton')}
                            </button>
                            <button onClick={() => { setIncorrectInput(null); setInputValue(null); setIsClicked(false); }} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-r">
                                {t("addCategory.cancelButton")}
                            </button>
                        </div>
                    </div>
                </div>) :
                (<button onClick={() => { setIsClicked(true); }} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-4">
                    {t('addCategory.mainButtonName')}
                </button>)}
            <ToastContainer position="top-center" autoClose={3000} />

        </>
    );
}
export default AddCategoryButton;