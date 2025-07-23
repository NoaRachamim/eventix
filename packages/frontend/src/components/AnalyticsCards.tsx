import React, { useEffect, useState } from 'react';
import { FaUserPlus } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { NumCard } from "../services/usersService"; // להשתמש בשירות מותאם אישית

const UserPlusIcon = FaUserPlus as unknown as React.FC<React.SVGProps<SVGSVGElement>>;

const AnalyticsCards = () => {
  const [newUsers, setNewUsers] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { t }: { t: (key: string) => string } = useTranslation();

useEffect(() => {
    const fetchNewUsers = async () => {
      try {
        const response = await NumCard();
        if (response.count !== undefined) {
          setNewUsers(response.count);
        }
      } catch (error) {
        setNewUsers(0);
        console.error("Error fetching new users count:", error);
      } finally {
        setLoading(false); // עדכון מצב טעינה
      }
    };

    fetchNewUsers(); // קריאה לפונקציה
  }, []); // התלות ריקה, כך שהקריאה תתבצע רק כאשר הרכיב נטען

  return (
    <div className="bg-gray-100 h-screen grid place-items-center">
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg transition-transform duration-300 ease-in-out max-w-xs w-full hover:scale-105">
        <div className="bg-gray-50 border-b border-gray-200 rounded-t-lg p-4">
          <h5 className="m-0 text-xl font-semibold text-gray-600">
            {t('NewUsersCard.title')}
          </h5>
        </div>
        <div className="p-6">
          <div className="flex items-center">
            <UserPlusIcon className="text-4xl text-green-600 mr-4" />
            {loading ? (
              <h4 className="m-0 text-3xl font-bold text-gray-700">
                {t('common.loading')}...
              </h4>
            ) : error ? (
              <h4 className="m-0 text-xl font-bold text-red-600">
                {t('common.error')}: {error}
              </h4>
            ) : (
              <h4 className="m-4 text-3xl font-bold text-gray-800">
                {newUsers !== null ? newUsers : t('common.noData')}
              </h4>
            )}
          </div>
          <p className="m-0 text-base text-gray-700 mt-0">
            {t('NewUsersCard.description')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCards;
