import { useState } from "react";
import axios from "axios";
import styles from "../css/MealTrainFlow.module.css"
export const MealTrainForm = () => {

    const [formData, setFormData] = useState({
        name: '',
        address: '',
        deliveryTime: '',
        selectedDates: [] as string[],
        adults: '',
        childrens: '',
        dietaryInfo: '',
        favoriteFoods: '',
        extraDetails: '',
        photo:null as File| null,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };
    
const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const newDate = e.target.value;
  if (newDate && !formData.selectedDates.includes(newDate)) {
    setFormData((prev) => ({
      ...prev,
      selectedDates: [...prev.selectedDates, newDate],
    }));
  }
};

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file=e.target.files?.[0]
        if(file){
            setFormData({ ...formData, photo:file });
        }
        
    };
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const data = new FormData();

  data.append("name", formData.name);
  data.append("address", formData.address);
  data.append("deliveryTime", formData.deliveryTime);
  data.append("adults", formData.adults);
  data.append("childrens", formData.childrens);
  data.append("dietaryInfo", formData.dietaryInfo);
  data.append("favoriteFoods", formData.favoriteFoods);
  data.append("extraDetails", formData.extraDetails);

  // מערך תאריכים - נשלח כל תאריך בנפרד עם אותו שם
  formData.selectedDates.forEach(date => {
    data.append("selectedDates[]", date);
  });

  if (formData.photo) {
    data.append("photo", formData.photo);
  }

  try {
    // const response = await axios.post("http://localhost:3001/api/meal-trains", data, {
    //   headers: { "Content-Type": "multipart/form-data" },
    // });

    alert("המערך נוצר בהצלחה!");
    // console.log(response.data);
  } catch (error) {
    console.error("שגיאה בשליחה:", error);
    alert("אירעה שגיאה ביצירת מערך הארוחות.");
  }
};

 


//         <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-green-300">

//             <h2 className="text-2xl font-bold mb-4 text-green-800">צור מערך ארוחות</h2>

//             <form className="space-y-4" onSubmit={handleSubmit}>
//                 {/* Meal Train Name */}
//                 <div>
//                     <label className="block text-green-700 font-semibold mb-1">שם המערך</label>
//                     <input name="name" type="text" value={formData.name} className="w-full border border-gray-300 p-2 rounded" placeholder="למשל: משפחת כהן" onChange={handleChange} />
//                 </div>

//                 {/* Address */}
//                 <div>
//                     <label className="block text-green-700 font-semibold mb-1">כתובת</label>
//                     <input name="address" type="text" value={formData.address} className="w-full border border-gray-300 p-2 rounded" onChange={handleChange} />
//                 </div>

//                 {/* Preferred Time */}
//                 <div>
//                     <label className="block text-green-700 font-semibold mb-1">שעת משלוח מועדפת</label>
//                     <input name="deliveryTime" type="time" value={formData.deliveryTime} className="w-full border border-gray-300 p-2 rounded" onChange={handleChange} />
//                 </div>
//         {/* Date Selection */}
// <div>
//   <label className="block text-green-700 font-semibold mb-1">תאריכים נבחרים</label>
//   <input
//     type="date"
//     onChange={handleDateChange}
//     className="w-full border border-gray-300 p-2 rounded"
//   />

//   <div className="mt-2 text-sm text-gray-700">
//     :תאריכים שנבחרו
//     <ul className="list-disc pl-5">
//       {formData.selectedDates.map((date) => (
//         <li  className="flex justify-start items-center space-x-1">
//           <span style={{ fontSize: '37px' }}>• </span>
//           {date}
//           <button
//             type="button"
//             className="text-red-600 ml-2 text-sm"
//             onClick={() => {
//               setFormData((prev) => ({
//                 ...prev,
//                 selectedDates: prev.selectedDates.filter((d) => d !== date),
//               }));
//             }}
//           >
//           ❌
//           </button>
//         </li>
//       ))}
//     </ul>
//   </div>
// </div>



//                 {/* People to Cook For */}
//                 <div className="grid grid-cols-2 gap-4">
//                     <div>
//                         <label className="block text-green-700 font-semibold mb-1">מבוגרים</label>
//                         <input  name="adults" type="number" min="1" className="w-full border border-gray-300 p-2 rounded" onChange={handleChange} />
//                     </div>
//                     <div>
//                         <label className="block text-green-700 font-semibold mb-1">ילדים</label>
//                         <input name="childrens" type="number" min="0" className="w-full border border-gray-300 p-2 rounded" onChange={handleChange} />
//                     </div>
//                 </div>

//                 {/* Allergies/Preferences */}
//                 <div>
//                     <label className="block text-green-700 font-semibold mb-1">אלרגיות / העדפות תזונה</label>
//                     <textarea onChange={handleChange} name="dietaryInfo" value={formData.dietaryInfo} className="w-full border border-gray-300 p-2 rounded resize-none" rows={3}></textarea>
//                 </div>

//                 {/* Favorite Foods */}
//                 <div>
//                     <label className="block text-green-700 font-semibold mb-1">מאכלים אהובים (לא חובה)</label>
//                     <input onChange={handleChange} name="favoriteFoods" value={formData.favoriteFoods} type="text" className="w-full border border-gray-300 p-2 rounded" />
//                 </div>

//                 {/* Extra Details */}
//                 <div>
//                     <label className="block text-green-700 font-semibold mb-1">פרטים נוספים</label>
//                     <textarea onChange={handleChange} name="extraDetails" value={formData.extraDetails} className="w-full border border-gray-300 p-2 rounded resize-none" rows={3}></textarea>
//                 </div>

//                 {/* Photo Upload */}
//                 <div>
//                     <label className="block text-green-700 font-semibold mb-1"  >
//                       <ImageIcon/>תמונה (לא חובה)
//                       </label>
//                      <label htmlFor="thumbnail" >
                 
//                   {/* {t('EditEvent.image')} */}
//                   jjjclassName="block text-sm font-medium text-green-700 mb-1 flex items-center" 
//                 </label>
//                  <input
//                     type="file"
//                     id="thumbnail"
//                     name="thumbnail"
//                     accept="image/*"
                    
//                     className="hidden"
//                   />
//                     <input name="photo" onChange={handleFileChange} type="file" accept="image/*" className="w-full" />
//                 </div>

//                 {/* Submit */}
//                 <div className="flex justify-center">
//                     <button  type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg shadow">
//                         צור מערך ארוחות
//                     </button>
//                 </div>
//             </form>
//         </div>



   return (
   


<div className={`${styles.screen} ${styles.screen_active}`}>
   <div className={styles.header}>
    <div className={styles.header_title} >רכבת ארוחות חדשה</div>
    <button className={styles.back_btn} >←</button>
    
   </div>


   <div className={styles.container}>

    <div className={styles.step_indicator}>
                <div className={`${styles.step_dot} ${styles.step_dot_active}`}></div>
                <div className={styles.step_dot}></div>
                <div className={styles.step_dot}></div>
                <div className={styles.step_dot}></div>
                <div className={styles.step_dot}></div>
                <div className={styles.step_dot}></div>
    </div>
     
   <div className={styles.screen_title}>פרטים בסיסיים</div>
            <div className={styles.screen_subtitle}>ניצור שרשרת ארוחות כדי לתמוך במשפחה</div>
      <div className={styles.form_group}>
                <label className={styles.form_label}>שם שרשרת הארוחות</label>
                <input type="text" className={styles.form_input} placeholder="משפחת כהן" id="mealTrainName"/>
            </div>
            
            <div className={styles.form_group}>
                <label className={styles.form_label}>כתובת המשפחה</label>
                <input type="text" className={styles.form_input} placeholder="רחוב בן יהודה 15, תל אביב" id="familyAddress"/>
            </div>



   </div>
</div>



    )
}