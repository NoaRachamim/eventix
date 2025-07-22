// // import { useEffect, useState } from "react";
// // import { AssignedMenuItem, MenuAction, MenuActionData, User, MenuItem } from "../../../shared/src";
// // import { useTranslation } from "react-i18next";
// // import { useParams } from "react-router-dom";
// // import { fetchAuthenticatedUser } from "../services/usersService";
// // import { useSendSocketMessage } from "../components/hooks/useSendSocketMessage";
// // import { addMenuAction } from "../services/menuActionService";
// // import { ToastContainer, toast } from "react-toastify";

// // interface AddDishButtonProps {
// //   meals: MenuItem[]; // כל המנות הזמינות
// //   assignedMenuItems: AssignedMenuItem[] | null;
// //   user: User | null;
// // setAssignedMenuItems: React.Dispatch<React.SetStateAction<AssignedMenuItem[] | null>>;
// // }

// // const AddDishButton: React.FC<AddDishButtonProps> = ({ meals, assignedMenuItems, user, setAssignedMenuItems }) => {
// //   const [isClicked, setIsClicked] = useState(false);
// //   const [selectedMealName, setSelectedMealName] = useState<string | null>(null);
// //   const [sending, setSending] = useState(false);
// //   const [errorMsg, setErrorMsg] = useState<string | null>(null);
// //   const { eventId } = useParams<{ eventId: string }>();
// //   const { t }: { t: (key: string) => string } = useTranslation();
// //   const { send: sendSocket } = useSendSocketMessage();

// //   const getLastDishPosition = (): number => {
// //     let maxPosition = 0;
// //     assignedMenuItems?.forEach((item) => {
// //       if (!item.item.isCategory && item.item.position > maxPosition)
// //         maxPosition = item.item.position;
// //     });
// //     return maxPosition;
// //   };

// //   const handleAdd = async () => {
// //     if (!selectedMealName) {
// //       setErrorMsg(t("addDish.emptySelection"));
// //       return;
// //     }

// //     const selectedMeal = meals.find((m) => m.name === selectedMealName);
// //     if (!selectedMeal || !user || !eventId) return;

// //     const actionData: MenuActionData = {
// //       itemId: "",
// //       name: selectedMeal.name,
// //       notes: selectedMeal.notes,
// //       tags: selectedMeal.tags,
// //       categoryId: selectedMeal.categoryId,
// //       position: getLastDishPosition() + 1,
// //       assignedTo: user.id,
// //       isCategory: false
// //     };

// //     const action: MenuAction = {
// //       id: "",
// //       eventId,
// //       userId: user.id,
// //       actionType: "add_dish",
// //       timestamp: new Date(),
// //       actionData
// //     };

// //     try {
// //       setSending(true);
// //       const success = await addMenuAction(action); // שמירת פעולה בלבד!
// //       toast.success(t("addDish.success"));

// //       const newItem: AssignedMenuItem = {
// //         assignedUser: user,
// //         item: {
// //           id: "", // מזהה זמני – בעת טעינה מחדש יגיע מזהה אמיתי
// //           name: selectedMeal.name,
// //           notes: selectedMeal.notes,
// //           tags: selectedMeal.tags,
// //           categoryId: selectedMeal.categoryId,
// //           assignedTo: user.id,
// //           position: getLastDishPosition() + 1,
// //           isCategory: false,
// //           createdAt: new Date(),
// //           updatedAt: new Date()
// //         }
// //       };

// //       setAssignedMenuItems((prev) => [...(prev ?? []), newItem]);

// //       sendSocket({
// //         type: "dish",
// //         action: "add",
// //         payload: {
// //           name: selectedMeal.name,
// //           itemId: "", // מזהה זמני
// //           assignedUser: {
// //             id: user.id,
// //             name: user.name
// //           }
// //         }
// //       });

// //     } catch (err) {
// //       toast.error(`${t("addDish.error")} ${err instanceof Error ? err.message : ""}`);
// //     } finally {
// //       setSending(false);
// //       setSelectedMealName(null);
// //       setIsClicked(false);
// //       setErrorMsg(null);
// //     }
// //   };

// //   return (
// //     <>
// //       {isClicked ? (
// //         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
// //           <div className="bg-gray-100 border border-blue-400 text-blue-700 rounded shadow-lg p-6 m-4 w-full max-w-md">
// //             <div className="mb-4">
// //               <label className="block text-blue-700 text-sm font-bold mb-2">
// //                 {t("addDish.selectMeal")}
// //               </label>
// //               <select
// //                 onChange={(e) => setSelectedMealName(e.target.value)}
// //                 value={selectedMealName || ""}
// //                 className="w-full border px-3 py-2 rounded focus:outline-none focus:ring"
// //               >
// //                 <option value="">{t("addDish.choosePlaceholder")}</option>
// //                 {meals.map((meal) => (
// //                   <option key={meal.name} value={meal.name}>
// //                     {meal.name}
// //                   </option>
// //                 ))}
// //               </select>
// //               <p className="text-red-500 text-sm mt-2">{errorMsg}</p>
// //             </div>
// //             <div className="flex gap-2">
// //               <button
// //                 onClick={handleAdd}
// //                 className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
// //               >
// //                 {t("addDish.addButton")}
// //               </button>
// //               <button
// //                 onClick={() => { setIsClicked(false); setSelectedMealName(null); }}
// //                 className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
// //               >
// //                 {t("addDish.cancelButton")}
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       ) : (
// //         <button
// //           onClick={() => setIsClicked(true)}
// //           className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded m-4"
// //         >
// //           {t("addDish.mainButtonName")}
// //         </button>
// //       )}
// //       <ToastContainer position="top-center" autoClose={3000} />
// //     </>
// //   );
// // };

// // export default AddDishButton;
// import { useEffect, useState } from "react";
// import { AssignedMenuItem, MenuItem, MenuAction, MenuActionData, User } from "../../../shared/src";
// import { useTranslation } from "react-i18next";
// import { useParams } from "react-router-dom";
// import { fetchAuthenticatedUser } from "../services/usersService";
// import { useSendSocketMessage } from "../components/hooks/useSendSocketMessage";
// import { addMenuAction } from "../services/menuActionService";
// import { ToastContainer, toast } from "react-toastify";

// interface AddDishButtonProps {
//   meals: MenuItem[];
//   assignedMenuItems: AssignedMenuItem[] | null;
//   user: User | null;
//   setAssignedMenuItems: React.Dispatch<React.SetStateAction<AssignedMenuItem[] | null>>;
// }

// const AddDishButton: React.FC<AddDishButtonProps> = ({ meals, assignedMenuItems, user, setAssignedMenuItems }) => {
//   const [isClicked, setIsClicked] = useState(false);
//   const [isCustomMode, setIsCustomMode] = useState(false);
//   const [selectedMealName, setSelectedMealName] = useState<string | null>(null);
//   const [customNotes, setCustomNotes] = useState("");
//   const [customTags, setCustomTags] = useState("");
//   const [sending, setSending] = useState(false);
//   const [errorMsg, setErrorMsg] = useState<string | null>(null);
//   const { eventId } = useParams<{ eventId: string }>();
//   const { t }: { t: (key: string) => string } = useTranslation();
//   const { send: sendSocket } = useSendSocketMessage();

//   const getLastDishPosition = (): number => {
//     let max = 0;
//     assignedMenuItems?.forEach(i => {
//       if (!i.item.isCategory && i.item.position > max) max = i.item.position;
//     });
//     return max;
//   };

//   const handleAdd = async () => {
//     if (!eventId || !user) return;
//     let name = selectedMealName;
//     let notes = "";
//     let tags: string[] = [];

//     if (isCustomMode) {
//       if (!selectedMealName || selectedMealName.trim().length < 2) {
//         setErrorMsg("יש להזין שם מנה תקני");
//         return;
//       }
//       name = selectedMealName.trim();
//       notes = customNotes;
//       tags = customTags.split(",").map(tag => tag.trim()).filter(tag => tag);
//     } else {
//       const meal = meals.find(m => m.name === selectedMealName);
//       if (!meal) {
//         setErrorMsg("יש לבחור מנה מהרשימה");
//         return;
//       }
//       notes = meal.notes||"";
//       tags = meal.tags;
//     }

//     const actionData: MenuActionData = {
//       itemId: "",
//       name:name||"",
//       notes,
//       tags,
//       position: getLastDishPosition() + 1,
//       assignedTo: user.id,
//       isCategory: false
//     };

//     const action: MenuAction = {
//       id: "",
//       eventId,
//       userId: user.id,
//       actionType: "add_dish",
//       timestamp: new Date(),
//       actionData
//     };

//     try {
//       setSending(true);
//       await addMenuAction(action);
//       toast.success("המנה נוספה בהצלחה!");

//       const newItem: AssignedMenuItem = {
//         assignedUser: user,
//         item: {
//           id: "",
//           name:name||"",
//           notes,
//           tags,
//           assignedTo: user.id,
//           position: actionData.position||1,
//           categoryId: "",
//           isCategory: false,
//           createdAt: new Date(),
//           updatedAt: new Date()
//         }
//       };

//       setAssignedMenuItems(prev => [...(prev ?? []), newItem]);



//     } catch (err) {
//       toast.error("שגיאה בהוספת מנה");
//     } finally {
//       setSending(false);
//       setSelectedMealName(null);
//       setCustomNotes("");
//       setCustomTags("");
//       setIsClicked(false);
//       setIsCustomMode(false);
//       setErrorMsg(null);
//     }
//   };

//   return (
//     <>
//       {isClicked ? (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-gray-100 border border-green-400 text-green-700 rounded shadow-lg p-6 m-4 w-full max-w-md">
//             <label className="block text-green-700 text-sm font-bold mb-2">
//               {isCustomMode ? "הזן שם מנה חדשה" : "בחר מנה מהרשימה"}
//             </label>

//             {isCustomMode ? (
//               <>
//                 <input
//                   type="text"
//                   value={selectedMealName || ""}
//                   onChange={(e) => setSelectedMealName(e.target.value)}
//                   className="w-full mb-2 border px-3 py-2 rounded"
//                   placeholder="שם מנה"
//                 />
//                 <textarea
//                   value={customNotes}
//                   onChange={(e) => setCustomNotes(e.target.value)}
//                   className="w-full mb-2 border px-3 py-2 rounded"
//                   placeholder="הערות"
//                 />
//                 <input
//                   type="text"
//                   value={customTags}
//                   onChange={(e) => setCustomTags(e.target.value)}
//                   className="w-full mb-2 border px-3 py-2 rounded"
//                   placeholder="תגיות מופרדות בפסיק"
//                 />
//               </>
//             ) : (
//               <select
//                 value={selectedMealName || ""}
//                 onChange={(e) => setSelectedMealName(e.target.value)}
//                 className="w-full mb-2 border px-3 py-2 rounded"
//               >
//                 <option value="">בחר מנה מומלצת...</option>
//                 {meals.map((m) => (
//                   <option key={m.name} value={m.name}>
//                     {m.name}
//                   </option>
//                 ))}
//               </select>
//             )}

//             <p className="text-red-500 text-sm mb-2">{errorMsg}</p>

//             <div className="flex gap-2">
//               <button
//                 onClick={handleAdd}
//                 className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
//               >
//                 הוסף מנה
//               </button>
//               <button
//                 onClick={() => {
//                   setIsClicked(false);
//                   setIsCustomMode(false);
//                   setErrorMsg(null);
//                 }}
//                 className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
//               >
//                 ביטול
//               </button>
//               <button
//                 onClick={() => {
//                   setIsCustomMode(!isCustomMode);
//                   setSelectedMealName(null);
//                   setCustomNotes("");
//                   setCustomTags("");
//                 }}
//                 className="bg-blue-100 hover:bg-blue-200 text-blue-700 font-bold py-2 px-4 rounded"
//               >
//                 {isCustomMode ? "בחר מנה מומלצת" : "צור מנה מותאמת"}
//               </button>
//             </div>
//           </div>
//         </div>
//       ) : (
//         <button
//           onClick={() => setIsClicked(true)}
//           className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded m-4"
//         >
//           הוסף מנה
//         </button>
//       )}
//       <ToastContainer position="top-center" autoClose={3000} />
//     </>
//   );
// };

// export default AddDishButton;
import { useEffect, useState } from "react";
import { AssignedMenuItem, MenuAction, MenuActionData, User } from "../../../shared/src";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { fetchAuthenticatedUser } from "../services/usersService";
import { useSendSocketMessage } from "../components/hooks/useSendSocketMessage";
import { addMenuAction } from "../services/menuActionService";
import { ToastContainer, toast } from "react-toastify";

interface AddDishButtonProps {
  assignedMenuItemsProps: AssignedMenuItem[] | null;
  categoryId:string;
}

const AddDishButton: React.FC<AddDishButtonProps> = ({ assignedMenuItemsProps,categoryId }) => {
  const [isClicked, setIsClicked] = useState(false);
  const [inputValue, setInputValue] = useState<string | null>(null);
  const [incorrectInput, setIncorrectInput] = useState<string | null>(null);
  const { t }: { t: (key: string) => string } = useTranslation();
  const [userId, setUserId] = useState<string | null>(null);
  const [send, setSending] = useState<boolean>(false);
  const { eventId } = useParams<{ eventId: string }>();
  const { send: sendSocket } = useSendSocketMessage();

  useEffect(() => {
    if (incorrectInput) {
      checkAndSendInputValue();
    }
  }, [t]);

  useEffect(() => {
    const getUser = async () => {
      const user: User = await fetchAuthenticatedUser();
      setUserId(user.id);
    };
    getUser();
  }, []);

  const getLastPosition = (): number => {
    let max = 0;
    assignedMenuItemsProps?.forEach((item) => {
      if (!item.item.isCategory && item.item.position > max) {
        max = item.item.position;
      }
    });
    return max;
  };

  const checkAndSendInputValue = () => {
    if (inputValue == null || inputValue === "")
      setIncorrectInput(t('addDish.inCorrectInput.nothing'));
    else if (inputValue.length === 1)
      setIncorrectInput(t('addDish.inCorrectInput.short'));
    else if (!/^[\u0590-\u05FFa-zA-Z]/.test(inputValue))
      setIncorrectInput(t('addDish.inCorrectInput.startDigit'));
    else {
      setIncorrectInput(null);
      addDishSend(inputValue);
    }
  };

  const addDishSend = async (name: string) => {
    try {
      setSending(true);
      if (!eventId) throw new Error(t('addDish.alert.unknownEvent'));
      if (!userId) throw new Error(t('addDish.alert.unknownUser'));

      const menuActionData: MenuActionData = {
        itemId: "",
        name,
        position: getLastPosition() + 1,
        isCategory: false,
        categoryId:categoryId,
        assignedTo: userId,
        notes: "",
        tags: []
      };

      const menuAction: MenuAction = {
        id: "",
        eventId,
        userId,
        actionType: 'add_dish',
        actionData: menuActionData,
        timestamp: new Date()
      };

      const menuActionResponse: boolean = await addMenuAction(menuAction);
      toast.success(t('addDish.alert.success'));

      sendSocket({
        type: 'dish',
        action: 'add',
        payload: {
          name,
          position: menuActionData.position,
          assignedUser: {
            id: userId,
            name: userId // אפשר לעדכן לשם אמיתי אם יש
          }
        }
      });
            // 🟢 שידור WebSocket לצד ה־Client!
      sendSocket({
        type: 'dish',
        action: 'add',
        payload: {
          name,
          position: menuActionData.position
        }
      });

    } catch (err) {
      toast.error(`${t('addDish.alert.error')} ${err instanceof Error && err.message}`);
      console.error('Failed to add dish:', err);
    } finally {
      setIsClicked(false);
      setInputValue(null);
      setSending(false);
    }
  };

  return (
    <>
      {isClicked ? (send ? (
        <div className="fixed inset-0 flex items-center justify-center">
          <svg className="animate-spin h-8 w-8 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
          </svg>
        </div>
      ) : (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-gray-100 border border-green-400 text-green-700 rounded shadow-lg p-6 m-4 w-full max-w-md">
            <div className="mb-4">
              <label className="block text-green-700 text-sm font-bold mb-2">
                {t('addDish.insertNewDish')}
              </label>
              <input
                type="text"
                placeholder={t('addDish.newDishPlaceholder')}
                onKeyDown={(event) => { if (event.key === 'Enter') checkAndSendInputValue(); }}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                onChange={(event) => setInputValue(event.currentTarget.value)}
              />
              <p className="text-red-500 text-sm font-bold italic">{incorrectInput}</p>
            </div>
            <div className="inline-flex">
              <button onClick={checkAndSendInputValue} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-l">
                {t('addDish.addButton')}
              </button>
              <button onClick={() => { setIncorrectInput(null); setInputValue(null); setIsClicked(false); }} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-r">
                {t("addDish.cancelButton")}
              </button>
            </div>
          </div>
        </div>
      )) : (
        <button onClick={() => setIsClicked(true)} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded m-4">
          {t('addDish.mainButtonName')}
        </button>
      )}
      <ToastContainer position="top-center" autoClose={3000} />
    </>
  );
};

export default AddDishButton;
