import React from 'react';
import i18n from '../i18n/i18n'; // ייבוא ישיר
// אין צורך ב־useTranslation אם לא משתמשים ב־t

const LanguageSwitcher: React.FC = () => {
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng); // זה הפונקציה האמיתית
  };

  return (
    <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
      <button onClick={() => changeLanguage('en')}>English</button>
      <button onClick={() => changeLanguage('he')}>עברית</button>
    </div>
  );
};

export default LanguageSwitcher;
