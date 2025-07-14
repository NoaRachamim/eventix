import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { useEffect, useState } from "react";
import { UserIcon } from "lucide-react";
import { Tooltip } from "react-tooltip";
import Profile from "./Proffile";
import { constants } from "buffer";
import { useLocation } from "react-router-dom";

function Navbar(){

     const { t }: { t: (key: string) => string } = useTranslation();


      const [profileImage, setProfileImage] = useState<string | null>(null);
      const [isFormOpen, setIsFormOpen] = useState(false); // מצב חדש לניהול פתיחת הטופס
      const [isProfileOpen, setIsProfileOpen] = useState(false);
//sava corent url
  // const [seeProfile, setSeeProfile] = useState(true);


  const location = useLocation();
  const seeProfile = !["/", "/register"].includes(location.pathname);

    return<>
    
  <header className="App-header">
           <div className="flex-1 text-center">
    <h1 className="text-xl font-bold">{t('title')}</h1>
  </div>

  {/* פרופיל + שפה בצד */}
  <div className="flex items-center gap-4">
    {seeProfile && (
      <button
        data-tooltip-id="profile-tooltip"
        data-tooltip-content="Go to Profile"
        onClick={() => setIsProfileOpen(true)}
        className="focus:outline-none"
      >
        {profileImage ? (
          <img
            src={profileImage}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover border-2 border-white"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-6 h-6 text-gray-700"
            >
              <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5Zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5Z" />
            </svg>
          </div>
        )}
      </button>
    )}

    <LanguageSwitcher />

    <Tooltip id="profile-tooltip" place="bottom" />
  </div>

</header> 
        <main>
               {/* פרופיל צידי */}
        {isProfileOpen && (
          <div style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '400px',
            height: '100%',
            backgroundColor: 'white',
            boxShadow: '-2px 0 5px rgba(0,0,0,0.3)',
            zIndex: 1000,
            overflowY: 'auto',
            transition: 'transform 0.3s ease-in-out'
          }}>
            <button
              onClick={() => setIsProfileOpen(false)}
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                fontSize: '1.5em',
                border: 'none',
                background: 'none',
                cursor: 'pointer'
              }}
            >
              ✕
            </button>
            <Profile embedded={true} onImageChange={setProfileImage} />
          </div>
        )}
        </main>
    </>
}
export default Navbar