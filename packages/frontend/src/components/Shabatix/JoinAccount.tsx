import React from 'react';
import { useParams } from 'react-router-dom';

const JoinAccountPage: React.FC = () => {
  const { accountName } = useParams<{ accountName: string }>();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white shadow-md rounded-2xl p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          הוזמנת להצטרף לחשבון ✨
        </h1>
        <p className="text-gray-600 text-sm mb-1">
          {`שם החשבון: `}
          <span className="font-medium text-gray-900">{accountName}</span>
        </p>
        <p className="text-gray-600 text-sm mb-6">
          מישהו הזמין אותך להצטרף לחשבון שיתוף שבת. אם תלחצ/י על הכפתור למטה, תצטרפ/י לחשבון באופן מיידי.
        </p>

        <button
          onClick={() => {
            // TODO: קריאה לשרת עם accountName
            console.log(`מאשר הצטרפות ל: ${accountName}`);
          }}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition duration-200"
        >
          אשר/י הצטרפות לחשבון
        </button>

        <p className="text-xs text-gray-400 mt-4">
          על ידי אישור ההזמנה, חשבונך יקושר לחשבון <span className="font-medium">{accountName}</span>.
        </p>
      </div>
    </div>
  );
};

export default JoinAccountPage;
