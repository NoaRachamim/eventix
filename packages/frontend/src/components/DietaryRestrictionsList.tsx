// import React, { useEffect, useState } from "react";
// import { FaPen } from "react-icons/fa";
// import { apiService } from "../services/api";
// const Icon = FaPen as any;



// interface Props {
//   selected: string[];
//   onChange: (newList: string[]) => void;
// }

// const DietaryRestrictionsList: React.FC<Props> = ({ selected, onChange }) => {
//   useEffect(() => {
//     const fetchDietaryOptions = async () => {
//       const options = await apiService.fetchDietaryRestrictions();
//       const namesOnly = options.map((opt: any) => opt.name);
//       setDietaryOptions(namesOnly);

//     };
//     fetchDietaryOptions();
//   }, []);
//   const [isEditing, setIsEditing] = useState(false);
//   const [dietaryOptions, setDietaryOptions] = useState<string[]>([]);
//   const toggleOption = (option: string) => {
//     if (selected.includes(option)) {
//       onChange(selected.filter((item) => item !== option));
//     } else {
//       onChange([...selected, option]);
//     }
//   };

//   return (
//     <div className="space-y-2">
//       <div className="flex items-center justify-between">
//         <label className="text-sm font-semibold">מגבלות תזונתיות:</label>
//         <Icon
//           className="text-gray-500 hover:text-green-600 cursor-pointer"
//           onClick={() => setIsEditing(!isEditing)}
//         />
//       </div>

//       {!isEditing ? (
//         <div className="text-sm text-gray-700">
//           {selected.length > 0
//             ? selected.join(", ")
//             : "לא נבחרו מגבלות תזונתיות"}
//         </div>
//       ) : (
//         <div className="space-y-1">
//           {dietaryOptions.map((option) => (
//             <div key={option} className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 id={option}
//                 checked={selected.includes(option)}
//                 onChange={() => toggleOption(option)}
//                 className="accent-green-600"
//               />
//               <label htmlFor={option} className="text-gray-700">
//                 {option}
//               </label>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default DietaryRestrictionsList;
