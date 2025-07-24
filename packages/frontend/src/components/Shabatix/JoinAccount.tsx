import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import accountService from '../../services/accountService';
import { useTranslation } from "react-i18next";

const JoinAccountPage: React.FC = () => {
  const { accountId } = useParams<{ accountId: string }>();
  const [accountName, setAccountName] = useState<string | null>(null);
  const { t }: { t: (key: string) => string } = useTranslation();

  useEffect(() => {
    const fetchAccountName = async () => {

      try {
        const name = await accountService.getAccountName();
        setAccountName(name);
        console.log("name", accountName)
      } catch (error) {
        console.error('Failed to fetch account name:', error);
      }
    };

    fetchAccountName();
  }, [accountId]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white shadow-md rounded-2xl p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          {t('JoinAccount.title')}
        </h1>

        <p className="text-gray-600 text-sm mb-1">
          {t('JoinAccount.account_name')}{' '}
          <span className="font-medium text-gray-900">{accountName}</span>
        </p>

        <p className="text-gray-600 text-sm mb-6">
          {t('JoinAccount.description')}
        </p>

        <button
          onClick={() => {
            console.log(`מאשר הצטרפות ל: ${accountName}`);
            // TODO: קריאה לשרת
          }}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition duration-200"
        >
          {t('JoinAccount.confirm_button')}
        </button>

        <p className="text-xs text-gray-400 mt-4">
          {t('JoinAccount.confirmation_note')} <span className="font-medium">{accountName}</span>
        </p>
      </div>
    </div>
  );
};

export default JoinAccountPage;
