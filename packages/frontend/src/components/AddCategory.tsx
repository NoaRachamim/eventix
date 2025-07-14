import { useEffect, useState } from "react";
import { AssignedMenuItem, MenuAction, MenuActionData, MenuActionType, User } from "@eventix/shared";
import { useParams } from "react-router-dom";
import { addMenuAction } from "../services/menuActionService";
import { useTranslation } from "react-i18next";
import i18n from "../i18n/i18n";
import { fetchAuthenticatedUser } from "../services/usersService";

interface AddCategoryProps {
    assignedMenuItemsProps: AssignedMenuItem[] | null;
    refresh: (assignedMenuItem: AssignedMenuItem) => void;
}
const AddCategory: React.FC<AddCategoryProps> = ({ assignedMenuItemsProps, refresh }) => {
    const [isClicked, setIsClicked] = useState(false);
    const [inputValue, setInputValue] = useState<string | null>(null);
    const [incorrectInput, setIncorrectInput] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isSucceeded, setIsSucceeded] = useState(false);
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
            if (!eventId) {
                throw new Error(t('addCategory.alert.unknownEvent'));
            }
            if (!userId) {
                throw new Error(t('addCategory.alert.unknownUser'));
            }
            setSending(true);
            setIsClicked(false);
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
            setIsSucceeded(true);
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
                    createdAt: new Date(),
                    updatedAt: new Date()
                }
            };
            refresh(menuItem);
        }
        catch (err) {
            setIsClicked(false);
            setError(err instanceof Error ? err.message : t('addCategory.alert.error'));
            console.error('Failed to add category:', err);
        }
        finally {
            setInputValue(null);
            setSending(false);
        }
    }
    if (error) {
        return (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative m-4" role="alert">
                <strong className="font-bold">{t('addCategory.alert.error')}</strong>
                <span className="block sm:inline"> {error}</span>
                <span className="absolute top-0 bottom-0 right-0 px-4 py-3">
                    <svg className="fill-current h-6 w-6 text-red-500" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" 
                    onClick={() => { setError(null); }}><title>Close</title><path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z" /></svg>
                </span>
            </div>
        );
    }
    if (isSucceeded) {
        return (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative m-4" role="alert">
                <strong className="font-bold">
                    {t('addCategory.alert.success')}
                </strong>
                <span className="absolute top-0 bottom-0 right-0 px-4 py-3">
                    <svg onClick={() => { setIsSucceeded(false); }} className="fill-current h-6 w-6 text-green-500" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><title>Close</title><path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z" /></svg>
                </span>
            </div>
        );
    }
    return (
        <>{send && (<p>sending....</p>)}
            {isClicked ? (
                <div className="m-4">
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                            {t('addCategory.insertNewCategory')}
                        </label>
                        <input type="text" placeholder={t('addCategory.newCategoryPlaceholder')}
                            onKeyDown={(event) => { if (event.key === 'Enter') checkAndSendInputValue() }}
                            className="shadow appearance-none border rounded w-auto py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            onChange={
                                (event) => setInputValue(event.currentTarget.value)
                            } />
                        <p className="text-red-500 text-xs italic">{incorrectInput}</p>
                    </div>
                    <div className="inline-flex">
                        <button onClick={checkAndSendInputValue} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l">
                            {t('addCategory.addButton')}
                        </button>
                        <button onClick={() => { setIncorrectInput(null); setInputValue(null); setIsClicked(false); }} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-r">
                            {t("addCategory.cancelButton")}
                        </button>
                    </div>
                </div>


            ) :
                (<button onClick={() => { setIsClicked(true); }} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-4">
                    {t('addCategory.mainButtonName')}
                </button>)}

        </>
    );
}
export default AddCategory;