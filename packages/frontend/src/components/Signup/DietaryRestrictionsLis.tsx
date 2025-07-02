import React, { useEffect, useState } from "react";
import { fetchDietaryRestrictions } from "../../services/apiServices";
import { useTranslation } from 'react-i18next';
interface Props {
  selected: string[];
  onChange: (newList: string[]) => void;
}

/**
 * DietaryRestrictionsList component
 * Fetches dietary restriction options from the server and displays them as checkboxes.
 * Allows the user to select multiple restrictions and updates the parent form.
 * If fetching fails, shows an error message to the user.
 */
const DietaryRestrictionsList: React.FC<Props> = ({ selected, onChange }) => {
  // State for available dietary options
  const [dietaryOptions, setDietaryOptions] = useState<string[]>([]);
  // State for error message
  const [error, setError] = useState<string>("");
const { t } = useTranslation();
  // Fetch dietary restrictions from the server on mount
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const options = await fetchDietaryRestrictions();
        setDietaryOptions(options); // options is an array of strings
      } catch (error) {
        setError("לא ניתן לטעון מגבלות תזונתיות. נסה שוב מאוחר יותר.");
        console.error("Failed to fetch dietary restrictions:", error);
      }
    };
    fetchOptions();
  }, []);

  // Toggle selection of a dietary option
  const toggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((item) => item !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold">
  {t('signupForm.dietary.label') /* או כל key שמתאים לך בקבצי התרגום */}
</label>
      {/* Show error message if failed to fetch options */}
      {error && (
        <div className="text-red-600 text-xs mb-2">{error}</div>
      )}
      <div className="space-y-1">
        {/* Render a checkbox for each dietary option */}
        {dietaryOptions.map((option) => (
          <div key={option} className="flex items-center gap-2">
            <input
              type="checkbox"
              id={option}
              checked={selected.includes(option)}
              onChange={() => toggleOption(option)}
              className="accent-green-600"
            />
            <label htmlFor={option} className="text-gray-700">
              {option}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DietaryRestrictionsList;

