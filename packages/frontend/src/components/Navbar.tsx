
import React, { useEffect, useState } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import Profile from '../components/Proffile';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import LanguageSwitcher from './LanguageSwitcher';

function NavBar() {
    const { t }: { t: (key: string) => string } = useTranslation();
    const UserIcon = FaUserCircle as React.FC;
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [profileImage, setProfileImage] = useState<string | null>(null);
    const { user } = useAuth();

    const location = useLocation();
    const seeProfile = !["/", "/register"].includes(location.pathname);

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-black via-gray-900 to-black shadow-2xl border-b border-gray-800 py-4">
                <div className="text-center mb-4">
                    <h1 className="text-3xl font-bold text-white pb-4">{t('title')}</h1>
                </div>
                {/* תמונת פרופיל — בצד שמאל עליון */}
                {seeProfile && (
                    <div className="absolute top-4 start-6 z-20">
                        <button
                            data-tooltip-id="profile-tooltip"
                            data-tooltip-content="Go to Profile"
                            onClick={() => setIsProfileOpen(true)}
                            className="group relative focus:outline-none transform transition-all duration-300 hover:scale-110"
                        >
                            {profileImage ? (
                                <img
                                    src={profileImage}
                                    alt="Profile"
                                    className="w-12 h-12 rounded-full object-cover border-2 border-green-400 shadow-lg shadow-green-400/50 group-hover:shadow-green-400/80 transition-all duration-300"
                                />
                            ) : (
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center shadow-lg shadow-green-400/50 group-hover:shadow-green-400/80 transition-all duration-300">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                        className="w-7 h-7 text-white"
                                    >
                                        <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5Zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5Z" />
                                    </svg>
                                </div>
                            )}
                            <div className="absolute inset-0 rounded-full bg-green-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        </button>
                    </div>
                )}

                {/* בורר שפה — בצד ימין עליון */}
                <div className="absolute top-4 right-6 z-20">
                    <LanguageSwitcher />
                </div>

                {/* <div className="flex items-center gap-4">
                    {seeProfile && (
                        <button
                            data-tooltip-id="profile-tooltip"
                            data-tooltip-content="Go to Profile"
                            onClick={() => setIsProfileOpen(true)}
                            className="group relative focus:outline-none transform transition-all duration-300 hover:scale-110"
                        >
                            {profileImage ? (
                                <img
                                    src={profileImage}
                                    alt="Profile"
                                    className="w-12 h-12 rounded-full object-cover border-2 border-green-400 shadow-lg shadow-green-400/50 group-hover:shadow-green-400/80 transition-all duration-300"
                                />
                            ) : (
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center shadow-lg shadow-green-400/50 group-hover:shadow-green-400/80 transition-all duration-300">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                        className="w-7 h-7 text-white"
                                    >
                                        <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5Zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5Z" />
                                    </svg>
                                </div>
                            )}
                            <div className="absolute inset-0 rounded-full bg-green-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        </button>
                    )}
                </div>

                <div className="absolute top-4 left-6 z-20">
                    <LanguageSwitcher />
                </div> */}

                {/* סרגל הניווט המרכזי */}
                <div className="flex justify-center w-full px-6">
                    {seeProfile && (
                        <nav className="flex gap-2 md:gap-3">
                            <StyledLink to="/AppHome">{t("NavBar.Home_Button")}</StyledLink>
                            {user?.role === 'administrator' &&
                                (<>
                                    <StyledLink to="/Analytics">{t("NavBar.Analytics_Button")}</StyledLink>
                                    <StyledLink to="/user_management">{t("NavBar.User_Management_Button")}</StyledLink>
                                </>)
                            }
                            <StyledLink to="/events">{t("NavBar.Events_Button")}</StyledLink>
                            <StyledLink to="/Shabbat">{t("NavBar.Shabbat_Button")}</StyledLink>
                            <StyledLink to="/meals">{t("NavBar.Meals_Button")}</StyledLink>
                        </nav>
                    )}
                </div>

                <Tooltip id="profile-tooltip" place="bottom" />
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
    );
}

const StyledLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
    <Link
        to={to}
        className="
            relative px-4 py-2 rounded-lg font-medium text-white text-sm md:text-base
            bg-gradient-to-r from-gray-800 to-gray-900
            border border-gray-700/60 hover:border-gray-500/80
            shadow-md shadow-gray-800/30 hover:shadow-gray-600/50
            transform transition-all duration-300 ease-out
            hover:scale-105 hover:-translate-y-1
            active:scale-95
            overflow-hidden
            group
            min-w-[100px]
            no-underline
            block
            text-center
        "
        onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
        }}
        onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1) translateY(0)';
        }}
    >
        <span className="relative z-10">{children}</span>
        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
    </Link>
);

export default NavBar;