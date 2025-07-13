import React, { useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import LanguageSwitcher from './components/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import MenuDisplay from './components/MenuDisplay';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { enUS, heIL } from '@mui/material/locale';
import './App.css';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import i18n from './i18n/i18n';
import { ToastContainer } from 'react-toastify';
import SignupForm from './components/Signup/SignupForm';
import EventShareRouter from './components/EventShare/EventShareRouter';
import { CssBaseline } from '@mui/material';
import { MealTrainForm } from './components/MealTrainForm';
import 'react-toastify/dist/ReactToastify.css';


function App() { const { i18n } = useTranslation();
  const { t }: { t: (key: string) => string } = useTranslation();
  useEffect(() => {
  document.documentElement.dir = i18n.dir();
}, [i18n.language]);

   
  // יוצרים את ה-theme דינמית לפי השפה הנוכחית
  const theme = useMemo(() => {
    const direction = i18n.language === 'he' ? 'rtl' : 'ltr';
    const locale = i18n.language === 'he' ? heIL : enUS;

    return createTheme(
      {
        direction,
        // typography: {
        //   // אפשר לשים פה הגדרות גופן לפי שפה אם רוצים
        // },
      },
      locale
    );
  }, [i18n.language]);





  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
        document.documentElement.lang = i18n.language;
  }, [i18n.language]);


  return (
    <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
      <ToastContainer/>
      <Router>
        <header  className="App-header">
          <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>
            {/* סטטוס בריאות יועבר מהקומפוננטה הפנימית */}
          </div>
          <h1>{t('title')}</h1>
              <LanguageSwitcher />


        </header>
        {/* להעביר לטופס הרשמה או התחברות של אביטל */}
        {/* הוספתי כפתור להרשמה דרך גוגל */}
        <Routes>
          <Route path="/" element={<MealTrainForm/>  }/>
          <Route path="/events" element={
            <ThemeProvider theme={theme}>
               <CssBaseline />
                <EventsList />
            </ThemeProvider>

          } />
          <Route path="/share/:token" element={<EventShareRouter />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/menu/:eventId" element={<MenuDisplay />} />
          <Route path="/register" element={<SignupForm />} />
          <Route path="/login_page" element={<LoginPage />} />
          <Route path="/login" element={<Login />} />
             <Route path="/login" element={<Login />} />
          {/* <Route path="/event/:id/menu" element={<div>Menu Display Component</div>} /> */}
          <Route path="/menu/:eventId/" element={<MenuDisplay />} />
          {/* Add more routes as needed */}
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Router>
    </div>
  );
};
export default App;