// import React, { useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import EventsList from './components/EventsList';
// import EventDetails from './components/EventDetails';
// // import  EventCard  from './components/EventCard';
// import Login from './components/Login';
// import ChangePassword from './components/Password';
// import LanguageSwitcher from './components/LanguageSwitcher';




// // import { useEffect } from 'react';
// // import { useTranslation } from 'react-i18next';
// // import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
// // import './App.css';
// // import EventDetails from './components/EventDetails';
// // import EventShareRouter from './components/EventShare/EventShareRouter';
// // import EventsList from './components/EventsList';
// // import LanguageSwitcher from './components/LanguageSwitcher';
// // import Login from './components/Login';
// // import LoginPage from './components/LoginPage';
// // import MenuDisplay from './components/MenuDisplay';
// // import { ToastContainer } from 'react-toastify';
// // import SignupForm from './components/Signup/SignupForm';
// // import i18n from './i18n/i18n';


// // function App() {
// //     const  { t }: { t: (key: string) => string } = useTranslation();

// //   useEffect(() => {
// //     const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
// //     document.documentElement.dir = dir;
// //   }, [i18n.language]);
// //   return (
// //     <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
// //       <Router>
// //         <header className="App-header">
// //           <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
// //           <div style={{ fontSize: '14px', opacity: 0.8 }}>
// //             {/* סטטוס בריאות יועבר מהקומפוננטה הפנימית */}
// //           </div>
// //           <h1>{t('title')}</h1>
// //           <LanguageSwitcher />
// //         </header>
// //         {/* להעביר לטופס הרשמה או התחברות של אביטל */}
// //         {/* הוספתי כפתור להרשמה דרך גוגל */}
// //         <Routes>
// //           <Route path="/" element={<Login />} />
// //           <Route path="/events" element={<EventsList />} />
// //           <Route path="/share/:token" element={<EventShareRouter />} />
// //           <Route path="/event/:id" element={<EventDetails />} />
// //           <Route path="/register" element={<SignupForm />} />
// //           <Route path="/login_page" element={<LoginPage />} />
// //           <Route path="/login" element={<Login />} />
// //           {/* <Route path="/event/:id/menu" element={<div>Menu Display Component</div>} /> */}
// //           <Route path="/menu/:eventId/" element={<MenuDisplay />} />
// //           {/* Add more routes as needed */}
// //           <Route path="*" element={<div>404 Not Found</div>} />
// //           <Route path="/menu/:eventId" element={<MenuDisplay />} />
// //         </Routes>
// //       </Router>
// //       </div>
// //   );
// // };
// // export default App;

// import { useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
// import './App.css';
// import EventDetails from './components/EventDetails';
// import EventShareRouter from './components/EventShare/EventShareRouter';
// import EventsList from './components/EventsList';
// import LanguageSwitcher from './components/LanguageSwitcher';
// import Login from './components/Login';
// import LoginPage from './components/LoginPage';
// import MenuDisplay from './components/MenuDisplay';
// import { ToastContainer } from 'react-toastify';
// import SignupForm from './components/Signup/SignupForm';
// import i18n from './i18n/i18n';
// import Favicon from './favicon-48x48-lowered.png'; // 💡 ייבוא של הלוגו

// function App() {
//   const { t }: { t: (key: string) => string } = useTranslation();

//   useEffect(() => {
//     // כיוון טקסט
//     const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
//     document.documentElement.dir = dir;

//     // כותרת הדפדפן
//     document.title = "Eventix  ";

//     // favicon מתוך src
//     const favicon = document.querySelector("link[rel='icon']") || document.createElement('link');
//     favicon.setAttribute('rel', 'icon');
//     favicon.setAttribute('type', 'image/png');
//     favicon.setAttribute('href', Favicon); // 🟢 משתמש בקובץ מתוך src
//     document.head.appendChild(favicon);
//   }, [i18n.language]);

//   return (
//     <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
//       <Router>
//         <header className="App-header">
//           <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
//           <div style={{ fontSize: '14px', opacity: 0.8 }}></div>
//           <h1>{t('title')}</h1>
//           <LanguageSwitcher />
//         </header>
//         <Routes>
//           <Route path="/" element={<Login />} />
//           <Route path="/events" element={<EventsList />} />
//           <Route path="/share/:token" element={<EventShareRouter />} />
//           <Route path="/event/:id" element={<EventDetails />} />
//           <Route path="/register" element={<SignupForm />} />
//           <Route path="/login_page" element={<LoginPage />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/menu/:eventId/" element={<MenuDisplay />} />
//           <Route path="*" element={<div>404 Not Found</div>} />
//           <Route path="/menu/:eventId" element={<MenuDisplay />} />
//         </Routes>
//       </Router>
//     </div>
//   );
// }

// export default App;
import { useEffect } from 'react';

import { useTranslation } from 'react-i18next';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import EventDetails from './components/EventDetails';
import EventShareRouter from './components/EventShare/EventShareRouter';
import EventsList from './components/EventsList';
import LanguageSwitcher from './components/LanguageSwitcher';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import MenuDisplay from './components/MenuDisplay';
import { ToastContainer } from 'react-toastify';
import SignupForm from './components/Signup/SignupForm';
import i18n from './i18n/i18n';

function App() {
  const { t }: { t: (key: string) => string } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
  }, [i18n.language]);

  return (
    <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
      <Router>
        <header className="App-header">
          <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>
            {/* סטטוס בריאות יועבר מהקומפוננטה הפנימית */}
          </div>
          <h1>{t('title')}</h1>
          <LanguageSwitcher />
        </header>

        <Routes>
          {/* // <Route path="/events" element={<EventsList />} />
          // <Route path="/event/:id" element={<EventDetails />} />
          // <Route path="/ChangePassword" element={<ChangePassword />} />
          // <Route path="/" element={<Login />} />
          // <Route path="/" element={<LoginPage />} /> */}

          <Route path="/" element={<Login />} />
          <Route path="/events" element={<EventsList />} />
          <Route path="/share/:token" element={<EventShareRouter />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/register" element={<SignupForm />} />
          <Route path="/login_page" element={<LoginPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/menu/:eventId/" element={<MenuDisplay />} />
          <Route path="*" element={<div>404 Not Found</div>} />
          <Route path="/menu/:eventId" element={<MenuDisplay />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
